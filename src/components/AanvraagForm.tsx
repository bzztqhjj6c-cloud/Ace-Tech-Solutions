"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { submitAanvraag, type AanvraagState } from "@/app/(site)/opdrachtgevers/actions";
import { BronVelden } from "@/components/BronVelden";
import { AANVRAAG_VELDEN, type AanvraagVeld } from "@/lib/aanvraag";
import { PREMIUM_CTA_STYLE, PREMIUM_TILE_STYLE } from "@/lib/premiumStyle";

const initialState: AanvraagState = { status: "idle" };

const labelClass = "eyebrow block opacity-70";
const inputClass =
  "mt-1 w-full border border-line/60 bg-panel px-4 py-3 text-foreground placeholder:text-foreground/40 focus:border-accent focus:outline-none";

function Veld({ veld }: { veld: AanvraagVeld }) {
  const id = `aanvraag-${veld.naam}`;
  const label = (
    <label htmlFor={id} className={labelClass}>
      {veld.label}
      {veld.verplicht ? " *" : ""}
    </label>
  );
  if (veld.type === "textarea") {
    return (
      <div className="sm:col-span-2">
        {label}
        <textarea id={id} name={veld.naam} rows={4} maxLength={veld.max} required={veld.verplicht} className={inputClass} />
      </div>
    );
  }
  return (
    <div>
      {label}
      <input
        id={id}
        name={veld.naam}
        type={veld.type ?? "text"}
        required={veld.verplicht}
        maxLength={veld.max}
        autoComplete={veld.autoComplete}
        placeholder={veld.placeholder}
        className={inputClass}
      />
    </div>
  );
}

// Aanvraagformulier voor opdrachtgevers. Na het versturen komt op dezelfde plek
// de bevestiging, zodat de bezoeker ziet dat het gelukt is.
export function AanvraagForm() {
  const [state, formAction, pending] = useActionState(submitAanvraag, initialState);
  const blok = useRef<HTMLDivElement>(null);
  const verstuurd = state.status === "success";

  useEffect(() => {
    if (verstuurd) blok.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [verstuurd]);

  if (verstuurd) {
    return (
      <div ref={blok} aria-live="polite" className="scroll-mt-28 border border-accent/30 p-6 md:p-10" style={PREMIUM_TILE_STYLE}>
        <div className="flex h-14 w-14 items-center justify-center bg-accent text-[#0B2038]" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        <p className="eyebrow mt-6 text-accent tracking-[0.2em]">[ Aanvraag verstuurd ]</p>
        <p className="mt-4 text-lg leading-relaxed">{state.message}</p>
      </div>
    );
  }

  const [korteVelden, toelichtingVeld] = [
    AANVRAAG_VELDEN.filter((v) => v.naam !== "toelichting"),
    AANVRAAG_VELDEN.filter((v) => v.naam === "toelichting"),
  ];

  return (
    <div ref={blok} className="scroll-mt-28 border border-accent/30 p-6 md:p-8" style={PREMIUM_TILE_STYLE}>
      <form action={formAction} className="space-y-4">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="aanvraag-website">Laat dit veld leeg</label>
          <input id="aanvraag-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {korteVelden.map((veld) => (
            <Veld key={veld.naam} veld={veld} />
          ))}
          {toelichtingVeld.map((veld) => (
            <Veld key={veld.naam} veld={veld} />
          ))}
          <BronVelden id="aanvraag-bron" labelClassName={labelClass} inputClassName={inputClass} verplichtTeken />
        </div>

        <p className="text-xs opacity-60">Velden met een * zijn verplicht.</p>

        {state.status === "error" && (
          <p role="alert" className="eyebrow text-accent">{state.message}</p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="w-full cursor-pointer px-8 py-4 font-mono text-sm font-bold uppercase tracking-[0.1em] text-[#0B2038] transition-opacity hover:opacity-90 disabled:opacity-50 sm:w-auto md:text-base"
          style={PREMIUM_CTA_STYLE}
        >
          {pending ? "Versturen…" : "Verstuur aanvraag"}
        </button>

        <p className="text-xs opacity-60">
          Lees in onze{" "}
          <Link href="/privacyverklaring" className="underline hover:text-accent">
            privacyverklaring
          </Link>{" "}
          hoe wij met je gegevens omgaan.
        </p>
      </form>
    </div>
  );
}
