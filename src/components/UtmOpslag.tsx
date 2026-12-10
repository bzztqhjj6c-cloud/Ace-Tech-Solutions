"use client";

import { useEffect } from "react";
import { UTM_OPSLAG_SLEUTEL, UTM_VELDEN, schoonUtm } from "@/lib/bron";

// Bewaart de UTM-gegevens uit de link waarmee de bezoeker binnenkomt, zodat ze
// meegaan met een formulier op een latere pagina. Alleen in sessionStorage (geen
// cookie), en alleen als de link UTM-gegevens bevat.
export function UtmOpslag() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const utm = Object.fromEntries(UTM_VELDEN.map((veld) => [veld, schoonUtm(params.get(veld))]));
    if (!Object.values(utm).some(Boolean)) return;
    try {
      sessionStorage.setItem(UTM_OPSLAG_SLEUTEL, JSON.stringify(utm));
    } catch {
      // Opslag geblokkeerd (bijv. privévenster): dan gaan de velden leeg mee.
    }
  }, []);
  return null;
}
