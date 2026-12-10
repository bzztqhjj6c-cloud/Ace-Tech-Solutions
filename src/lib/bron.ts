// Bronmeting voor alle formulieren: "Hoe heb je ons gevonden?" en de UTM-gegevens
// uit de link waarmee de bezoeker binnenkwam. Geen cookies, geen externe trackers:
// de UTM-gegevens staan alleen in sessionStorage van de bezoeker zelf en gaan pas
// mee als iemand een formulier verstuurt.

export const BRON_OPTIES = [
  "Google",
  "LinkedIn",
  "Facebook of Instagram",
  "Indeed",
  "Via iemand die ik ken",
  "Anders",
] as const;

export const UTM_VELDEN = ["utm_source", "utm_medium", "utm_campaign"] as const;
export type UtmVeld = (typeof UTM_VELDEN)[number];

export const UTM_OPSLAG_SLEUTEL = "aceflex_utm";
const MAX_UTM_LENGTE = 150;

export function schoonUtm(waarde: string | null | undefined): string {
  return (waarde ?? "").replace(/[\r\n\t]+/g, " ").trim().slice(0, MAX_UTM_LENGTE);
}

type Bron = { bron: string; utm: Record<UtmVeld, string> };

// Leest en controleert de bronvelden uit een verstuurd formulier.
export function leesBron(formData: FormData): Bron | null {
  const bron = formData.get("bron")?.toString().trim() ?? "";
  if (!(BRON_OPTIES as readonly string[]).includes(bron)) return null;
  const utm = Object.fromEntries(
    UTM_VELDEN.map((veld) => [veld, schoonUtm(formData.get(veld)?.toString())]),
  ) as Record<UtmVeld, string>;
  return { bron, utm };
}

// Regels onderaan elke meldingsmail. Ontbreekt een UTM-waarde, dan "geen".
export function bronRegels({ bron, utm }: Bron): string[] {
  return [
    "",
    "Bron",
    `Hoe gevonden: ${bron}`,
    ...UTM_VELDEN.map((veld) => `${veld}: ${utm[veld] || "geen"}`),
  ];
}

export const BRON_FOUT = "Kies hoe je ons hebt gevonden.";
