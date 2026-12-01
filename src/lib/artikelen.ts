import groq from "groq";
import type { PortableTextBlock } from "next-sanity";
import { sanityClient } from "@/lib/sanity/client";
import { VASTE_ARTIKELEN } from "@/content/artikelen";

export type Artikel = {
  slug: string;
  titel: string;
  samenvatting: string;
  doelgroep?: "zzp" | "opdrachtgever" | "iedereen";
  gepubliceerdOp: string;
  bijgewerktOp?: string;
  tekst?: PortableTextBlock[];
};

const VELDEN = `"slug": slug.current, titel, samenvatting, doelgroep, gepubliceerdOp, bijgewerktOp`;
const lijstQuery = groq`*[_type == "artikel" && offline != true && defined(slug.current)] | order(gepubliceerdOp desc){${VELDEN}}`;
const slugQuery = groq`*[_type == "artikel" && offline != true && slug.current == $slug][0]{${VELDEN}, tekst}`;

// Zelfde cache als de vacatures: maximaal een minuut oud.
const OPTIES = { next: { revalidate: 60, tags: ["artikel"] } };

async function uitStudio(): Promise<Artikel[]> {
  if (!sanityClient) return [];
  try {
    return await sanityClient.fetch<Artikel[]>(lijstQuery, {}, OPTIES);
  } catch (error) {
    console.error("Artikelen ophalen uit Sanity mislukt:", error);
    return [];
  }
}

// Artikelen uit de Studio plus de vaste artikelen uit de code. Bij dezelfde slug
// gaat de Studio voor. Nieuwste eerst.
export async function getArtikelen(): Promise<Artikel[]> {
  const studio = await uitStudio();
  const slugs = new Set(studio.map((a) => a.slug));
  const vast = VASTE_ARTIKELEN.filter((a) => !slugs.has(a.slug));
  return [...studio, ...vast].sort((a, b) => Date.parse(b.gepubliceerdOp) - Date.parse(a.gepubliceerdOp));
}

export async function getArtikel(slug: string): Promise<Artikel | null> {
  if (sanityClient) {
    try {
      const artikel = await sanityClient.fetch<Artikel | null>(slugQuery, { slug }, OPTIES);
      if (artikel) return artikel;
    } catch (error) {
      console.error("Artikel ophalen uit Sanity mislukt:", error);
    }
  }
  return VASTE_ARTIKELEN.find((a) => a.slug === slug) ?? null;
}

export const DOELGROEP_LABEL: Record<NonNullable<Artikel["doelgroep"]>, string> = {
  zzp: "Voor zzp'ers",
  opdrachtgever: "Voor opdrachtgevers",
  iedereen: "Kennis",
};

export function formatDatum(iso: string): string {
  return new Intl.DateTimeFormat("nl-NL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Amsterdam",
  }).format(new Date(iso));
}
