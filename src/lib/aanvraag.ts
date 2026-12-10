// Velden van het aanvraagformulier op /opdrachtgevers. Gedeeld door het formulier
// en de server action, zodat labels, verplichte velden en lengtes gelijk blijven.
export type AanvraagVeld = {
  naam: string;
  label: string;
  verplicht: boolean;
  max: number;
  type?: "text" | "email" | "tel" | "textarea";
  autoComplete?: string;
  placeholder?: string;
};

export const AANVRAAG_VELDEN: AanvraagVeld[] = [
  { naam: "bedrijfsnaam", label: "Bedrijfsnaam", verplicht: true, max: 120, autoComplete: "organization" },
  { naam: "naam", label: "Naam", verplicht: true, max: 120, autoComplete: "name" },
  { naam: "telefoon", label: "Telefoon", verplicht: true, max: 40, type: "tel", autoComplete: "tel" },
  { naam: "email", label: "Mailadres", verplicht: true, max: 254, type: "email", autoComplete: "email" },
  {
    naam: "monteur",
    label: "Wat voor monteur zoek je?",
    verplicht: true,
    max: 200,
    placeholder: "Bijvoorbeeld een elektrotechnisch storingsmonteur",
  },
  { naam: "locatie", label: "Locatie", verplicht: true, max: 120, placeholder: "Plaats of regio" },
  { naam: "startdatum", label: "Gewenste startdatum", verplicht: false, max: 80, placeholder: "Bijvoorbeeld zo snel mogelijk" },
  { naam: "duur", label: "Duur van de inzet", verplicht: false, max: 80, placeholder: "Bijvoorbeeld drie maanden" },
  { naam: "ploegendienst", label: "Ploegendienst", verplicht: false, max: 120, placeholder: "Bijvoorbeeld dagdienst of 3 ploegen" },
  { naam: "toelichting", label: "Toelichting", verplicht: false, max: 5000, type: "textarea" },
];
