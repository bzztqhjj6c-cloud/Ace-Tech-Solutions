export const FUNCTIEGROEPEN = [
  "Storingsmonteur",
  "Onderhoudsmonteur",
  "Engineer",
  "Hoofd technische dienst",
  "Monteur Allround",
  "Monteur E",
  "Monteur E&I",
  "Monteur W",
  "Teamleider",
  "Werkvoorbereider",
  "Assemblagemonteur",
] as const;

export type Functiegroep = (typeof FUNCTIEGROEPEN)[number];

export const SECTOREN = [
  "Voedingsmiddelen",
  "Plastic",
  "Glas",
  "Verpakkingen",
  "Karton",
  "Energie",
  "Steen",
  "Proces",
  "Machinebouw",
] as const;

export type Sector = (typeof SECTOREN)[number];

export const REGIOS = [
  "Drenthe",
  "Flevoland",
  "Friesland",
  "Gelderland",
  "Groningen",
  "Limburg",
  "Noord-Brabant",
  "Noord-Holland",
  "Overijssel",
  "Utrecht",
  "Zeeland",
  "Zuid-Holland",
] as const;

export type Regio = (typeof REGIOS)[number];

export const PLOEGENDIENSTEN = ["Dagdienst", "2-Ploegen", "3-Ploegen", "4-Ploegen", "5-Ploegen"] as const;

export type Ploegendienst = (typeof PLOEGENDIENSTEN)[number];

export type VacatureStatus = "open" | "vervuld";

export interface Vacature {
  slug: string;
  titel: string;
  functiegroep: Functiegroep;
  brancheTitel?: string;
  // Altijd gevuld na het ophalen (lib/vacatures.ts): oude vacatures hebben één
  // regio/sector, wervingspagina's kunnen er meerdere hebben.
  regios: Regio[];
  sectoren: Sector[];
  ploegendiensten: Ploegendienst[];
  beschrijving: string;
  status: VacatureStatus;
  // "Geplaatst op" uit de Studio, of anders de aanmaakdatum (ISO-datum uit Sanity).
  geplaatst?: string;
  // Echte, openstaande opdracht: alleen dan JobPosting-gegevens voor Google Jobs.
  concreteOpdracht?: boolean;
  // Alleen bij een concrete opdracht, voor Google Jobs (en zichtbaar op de pagina).
  uurtarief?: number;
  plaats?: string;
  // Datum "JJJJ-MM-DD": laatste dag waarop reageren kan.
  reagerenTot?: string;
}

export interface SiteSettings {
  bedrijfsnaam: string;
  tagline: string;
  toonOfficieleBedrijfsnaam: boolean;
  kvk: string;
  logo?: {
    url?: string;
    alt?: string;
  } | null;
  contact: {
    email: string;
    telefoon: string;
    adres: string;
  };
  kleuren: {
    achtergrond: string;
    voorgrond: string;
    accent: string;
    lijn: string;
    paneel: string;
  };
}
