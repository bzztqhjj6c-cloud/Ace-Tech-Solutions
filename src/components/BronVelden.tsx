"use client";

import { useEffect, useRef } from "react";
import { BRON_OPTIES, UTM_OPSLAG_SLEUTEL, UTM_VELDEN, schoonUtm, type UtmVeld } from "@/lib/bron";

type Utm = Record<UtmVeld, string>;
const LEEG: Utm = { utm_source: "", utm_medium: "", utm_campaign: "" };

function leesUtm(): Utm {
  // Eerst de huidige link, dan wat bij binnenkomst is bewaard.
  const params = new URLSearchParams(window.location.search);
  const uitLink = Object.fromEntries(UTM_VELDEN.map((v) => [v, schoonUtm(params.get(v))])) as Utm;
  if (Object.values(uitLink).some(Boolean)) return uitLink;
  try {
    const bewaard = JSON.parse(sessionStorage.getItem(UTM_OPSLAG_SLEUTEL) ?? "null") as Partial<Utm> | null;
    if (bewaard) return Object.fromEntries(UTM_VELDEN.map((v) => [v, schoonUtm(bewaard[v])])) as Utm;
  } catch {
    // Geen toegang tot opslag of ongeldige inhoud: dan zonder UTM.
  }
  return LEEG;
}

// Verplichte keuze "Hoe heb je ons gevonden?" plus de UTM-gegevens als verborgen velden.
export function BronVelden({
  id,
  labelClassName,
  inputClassName,
  verplichtTeken = false,
}: {
  id: string;
  labelClassName: string;
  inputClassName: string;
  verplichtTeken?: boolean;
}) {
  const verborgen = useRef<HTMLDivElement>(null);
  // Na het laden de verborgen velden vullen (sessionStorage bestaat alleen in de browser).
  useEffect(() => {
    const utm = leesUtm();
    verborgen.current?.querySelectorAll<HTMLInputElement>("input").forEach((input) => {
      input.value = utm[input.name as UtmVeld] ?? "";
    });
  }, []);

  return (
    <div>
      <label htmlFor={id} className={labelClassName}>
        Hoe heb je ons gevonden?{verplichtTeken ? " *" : ""}
      </label>
      <select id={id} name="bron" required defaultValue="" className={inputClassName}>
        <option value="" disabled>
          Maak een keuze
        </option>
        {BRON_OPTIES.map((optie) => (
          <option key={optie} value={optie}>
            {optie}
          </option>
        ))}
      </select>
      <div ref={verborgen} hidden>
        {UTM_VELDEN.map((veld) => (
          <input key={veld} type="hidden" name={veld} defaultValue="" />
        ))}
      </div>
    </div>
  );
}
