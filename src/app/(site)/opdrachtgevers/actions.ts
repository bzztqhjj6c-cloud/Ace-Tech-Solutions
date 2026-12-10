"use server";

import { Resend } from "resend";
import { BRON_FOUT, bronRegels, leesBron } from "@/lib/bron";
import { CONTACT_EMAIL, FORM_RECIPIENT_EMAIL } from "@/lib/contact";
import {
  AANVRAAG_BEDANKT,
  AANVRAAG_CONFIRMATION_SUBJECT,
  aanvraagBevestigingHtml,
  aanvraagBevestigingText,
  formatSender,
} from "@/lib/email/confirmation";
import { AANVRAAG_VELDEN } from "@/lib/aanvraag";

export type AanvraagState = {
  status: "idle" | "success" | "error";
  message?: string;
};

const FOUT_VERSTUREN = `Versturen is niet gelukt. Probeer het later opnieuw, of bel of mail ons rechtstreeks via ${CONTACT_EMAIL}.`;

export async function submitAanvraag(
  _previousState: AanvraagState,
  formData: FormData,
): Promise<AanvraagState> {
  const lees = (naam: string) => formData.get(naam)?.toString().trim() ?? "";

  // Honeypot: bots vullen dit verborgen veld in.
  if (lees("website")) return { status: "success", message: AANVRAAG_BEDANKT };

  const waarden: Record<string, string> = {};
  for (const veld of AANVRAAG_VELDEN) {
    const waarde = lees(veld.naam);
    if (veld.verplicht && !waarde) {
      return { status: "error", message: "Vul alle velden met een * in." };
    }
    if (waarde.length > veld.max) {
      return { status: "error", message: `Het veld ${veld.label.toLowerCase()} is te lang.` };
    }
    waarden[veld.naam] = waarde;
  }

  const { email, telefoon, bedrijfsnaam, naam } = waarden;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "error", message: "Vul een geldig mailadres in." };
  }
  const cijfers = telefoon.replace(/\D/g, "");
  if (!/^\+?[\d\s().-]+$/.test(telefoon) || cijfers.length < 8 || cijfers.length > 15) {
    return { status: "error", message: "Vul een geldig telefoonnummer in." };
  }

  const bron = leesBron(formData);
  if (!bron) return { status: "error", message: BRON_FOUT };

  const apiKey = process.env.RESEND_API_KEY;
  const fromAddress = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !fromAddress) {
    return { status: "error", message: `Online aanvragen is nog niet ingesteld. Bel of mail ons via ${CONTACT_EMAIL}.` };
  }
  const from = formatSender(fromAddress);

  const regels = [
    `Terugbellen: ${telefoon} (${naam}, ${bedrijfsnaam})`,
    `Mail: ${email}`,
    "",
    "Aanvraag",
    ...AANVRAAG_VELDEN.filter((v) => v.naam !== "toelichting").map(
      (v) => `${v.label}: ${waarden[v.naam] || "(niet ingevuld)"}`,
    ),
    "",
    "Toelichting:",
    waarden.toelichting || "(geen toelichting)",
    ...bronRegels(bron),
  ];

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: FORM_RECIPIENT_EMAIL,
      // Geen replyTo naar de aanvrager: een Reply-To op een ander domein laat de
      // spamfilter van de mailhost deze mail als spam markeren (SPOOF_REPLYTO).
      subject: `Aanvraag opdrachtgever: ${bedrijfsnaam}`,
      text: regels.join("\n"),
    });
    if (error) {
      console.error("Aanvraag kon niet worden verstuurd:", error);
      return { status: "error", message: FOUT_VERSTUREN };
    }

    const { error: bevestigingFout } = await resend.emails.send({
      from,
      to: email,
      replyTo: CONTACT_EMAIL,
      subject: AANVRAAG_CONFIRMATION_SUBJECT,
      text: aanvraagBevestigingText(naam),
      html: aanvraagBevestigingHtml(naam),
    });
    // De aanvraag zelf is binnen; een mislukte bevestiging alleen loggen.
    if (bevestigingFout) console.error("Bevestiging aanvraag kon niet worden verstuurd:", bevestigingFout);

    return { status: "success", message: AANVRAAG_BEDANKT };
  } catch (error) {
    console.error("Aanvraag kon niet worden verstuurd:", error);
    return { status: "error", message: FOUT_VERSTUREN };
  }
}
