import groq from "groq";
import type { PortableTextBlock } from "next-sanity";
import { sanityClient } from "@/lib/sanity/client";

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

export async function getArtikelen(): Promise<Artikel[]> {
  if (!sanityClient) return [];
  try {
    return await sanityClient.fetch<Artikel[]>(lijstQuery, {}, OPTIES);
  } catch (error) {
    console.error("Artikelen ophalen uit Sanity mislukt:", error);
    return [];
  }
}

export async function getArtikel(slug: string): Promise<Artikel | null> {
  if (!sanityClient) return null;
  try {
    return await sanityClient.fetch<Artikel | null>(slugQuery, { slug }, OPTIES);
  } catch (error) {
    console.error("Artikel ophalen uit Sanity mislukt:", error);
    return null;
  }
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
