import "server-only";
import groq from "groq";
import { sanityClient } from "@/lib/sanity/client";
import { VASTE_ARTIKELEN } from "@/content/artikelen";
import { SITE_URL } from "@/lib/seo";

// IndexNow: meldt nieuwe en gewijzigde pagina's direct aan bij Bing (en andere
// zoekmachines die IndexNow gebruiken). De sleutel is geen geheim: hij staat
// bewust openbaar in /public, zodat Bing kan controleren dat de site van ons is.
export const INDEXNOW_KEY = "2dac6e58b880d4b9a1382371d4cf5ff7";

// Wat in deze periode is gewijzigd, wordt aangemeld. Ruimer dan een dag, zodat
// een gemiste of late dagelijkse run niets overslaat; dubbel aanmelden kan geen kwaad.
const VENSTER_MS = 48 * 60 * 60 * 1000;

// Ook vacatures en artikelen die net offline zijn gezet: dan haalt Bing ze weg.
const gewijzigdQuery = groq`*[_type in ["vacature", "artikel"] && defined(slug.current) && _updatedAt > $sinds]{
  _type, "slug": slug.current
}`;

// Pagina's die een overzicht tonen en dus mee veranderen.
const OVERZICHTEN = ["", "/opdrachten"];

export async function gewijzigdeUrls(nu = Date.now()): Promise<string[]> {
  const sinds = new Date(nu - VENSTER_MS).toISOString();
  const paden: string[] = [];

  if (sanityClient) {
    try {
      const docs = await sanityClient.fetch<{ _type: string; slug: string }[]>(
        gewijzigdQuery,
        { sinds },
        { cache: "no-store" },
      );
      for (const d of docs) paden.push(d._type === "vacature" ? `/opdrachten/${d.slug}` : `/kennis/${d.slug}`);
    } catch (error) {
      // Door het ruime venster komt een gemiste wijziging de volgende dag alsnog mee.
      console.error("IndexNow: wijzigingen ophalen uit Sanity mislukt:", error);
    }
  }
  for (const a of VASTE_ARTIKELEN) {
    if (Date.parse(a.bijgewerktOp ?? a.gepubliceerdOp) > nu - VENSTER_MS) paden.push(`/kennis/${a.slug}`);
  }

  if (paden.length === 0) return [];
  if (paden.some((p) => p.startsWith("/kennis/"))) paden.push("/kennis");
  return [...new Set([...OVERZICHTEN, ...paden])].map((p) => `${SITE_URL}${p}`);
}

export async function meldAan(urls: string[]): Promise<number> {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE_URL).host, key: INDEXNOW_KEY, urlList: urls }),
  });
  return res.status;
}
