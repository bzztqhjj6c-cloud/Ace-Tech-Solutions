import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { Sollicitatie } from "@/components/SollicitatieForm";
import { JsonLd } from "@/components/JsonLd";
import { LOGO_URL, SITE_NAME, SITE_URL, kortIn, pageMetadata } from "@/lib/seo";
import type { Vacature } from "@/lib/types";
import { getVacatureBySlug, getVacatures } from "@/lib/vacatures";
import { brancheTekst, heelNederland, opsomming, regioTekst } from "@/lib/vacature-weergave";

export const revalidate = 60;

// Bekende opdrachten worden vooraf opgebouwd; nieuwe opdrachten uit Sanity
// worden bij het eerste bezoek opgebouwd en daarna gecachet.
export async function generateStaticParams() {
  const vacatures = await getVacatures();
  return vacatures.map((vacature) => ({ slug: vacature.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vacature = await getVacatureBySlug(slug);
  if (!vacature) return {};

  return pageMetadata({
    // Formaat: "[Functie] [regio] | Ace Flex Solutions". Bij drie of meer regio's
    // (wervingspagina) alleen de functie; de regio's staan in de description.
    title:
      vacature.regios.length > 0 && vacature.regios.length <= 2
        ? `${vacature.titel} ${regioTekst(vacature)} | ${SITE_NAME}`
        : `${vacature.titel} | ${SITE_NAME}`,
    // Begin van de vacaturetekst; zonder tekst de regel die ook op de pagina staat.
    description: vacature.beschrijving
      ? kortIn(vacature.beschrijving)
      : `${vacature.functiegroep} in ${regioTekst(vacature)}`,
    path: `/opdrachten/${vacature.slug}`,
  });
}

function escapeHtml(tekst: string): string {
  return tekst.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Volledige vacaturetekst als HTML, met dezelfde alinea's als op de pagina.
function beschrijvingHtml(beschrijving: string): string {
  return beschrijving
    .split(/\n\s*\n/)
    .map((alinea) => alinea.trim())
    .filter(Boolean)
    .map((alinea) => `<p>${escapeHtml(alinea).replace(/\n/g, "<br>")}</p>`)
    .join("");
}

// Vandaag in Nederlandse tijd, als "JJJJ-MM-DD".
function vandaag(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Amsterdam" }).format(new Date());
}

// Google Jobs alleen voor een echte, openstaande opdracht (vinkje "Concrete
// opdracht" in de Studio) waarvan de reactietermijn niet voorbij is.
function toonInGoogleJobs(vacature: Vacature): boolean {
  return (
    vacature.status === "open" &&
    vacature.concreteOpdracht === true &&
    (!vacature.reagerenTot || vacature.reagerenTot >= vandaag())
  );
}

function formatTarief(bedrag: number): string {
  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(bedrag) ? 0 : 2,
  }).format(bedrag);
}

// JobPosting-schema met alleen gegevens die ook op de pagina staan: titel, tekst,
// "Geplaatst op", plaats en regio, en (als ingevuld) tarief en "Reageren kan tot".
function jobPostingSchema(vacature: Vacature) {
  const plaatsMetRegio = vacature.plaats
    ? [
        {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: vacature.plaats,
            ...(vacature.regios.length === 1 ? { addressRegion: vacature.regios[0] } : {}),
            addressCountry: "NL",
          },
        },
      ]
    : vacature.regios.map((regio) => ({
        "@type": "Place",
        address: { "@type": "PostalAddress", addressRegion: regio, addressCountry: "NL" },
      }));

  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: vacature.titel,
    ...(vacature.beschrijving ? { description: beschrijvingHtml(vacature.beschrijving) } : {}),
    url: `${SITE_URL}/opdrachten/${vacature.slug}`,
    ...(vacature.geplaatst ? { datePosted: vacature.geplaatst } : {}),
    ...(vacature.reagerenTot ? { validThrough: `${vacature.reagerenTot}T23:59:59` } : {}),
    employmentType: "CONTRACTOR",
    industry: brancheTekst(vacature),
    hiringOrganization: {
      "@type": "Organization",
      name: SITE_NAME,
      sameAs: SITE_URL,
      logo: LOGO_URL,
    },
    jobLocation: plaatsMetRegio,
    ...(typeof vacature.uurtarief === "number"
      ? {
          baseSalary: {
            "@type": "MonetaryAmount",
            currency: "EUR",
            value: { "@type": "QuantitativeValue", value: vacature.uurtarief, unitText: "HOUR" },
          },
        }
      : {}),
    // Er staat een sollicitatieformulier op de pagina zelf.
    directApply: true,
  };
}

// "5 november 2026", in Nederlandse tijd.
function formatDatum(iso: string): string {
  return new Intl.DateTimeFormat("nl-NL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Amsterdam",
  }).format(new Date(iso));
}

export default async function VacatureDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vacature = await getVacatureBySlug(slug);

  if (!vacature) notFound();

    const brancheLabel = brancheTekst(vacature);
  // Tarief, plaats en einddatum alleen bij een concrete opdracht (velden voor Google Jobs).
  const concreet = vacature.concreteOpdracht === true;

  return (
    <Container className="py-16 md:py-24">
      {/* Wervingsvacatures en vervulde vacatures niet: Google Jobs staat alleen
          echte vacatures toe. */}
      {toonInGoogleJobs(vacature) && <JsonLd data={jobPostingSchema(vacature)} />}

      <Link href="/opdrachten" className="eyebrow hover:text-accent">
        ← Alle opdrachten
      </Link>

      <div className="mt-6 border-b-2 border-line pb-8">
        <p className="eyebrow text-accent tracking-[0.2em]">
          [ {opsomming(vacature.sectoren)} ]
        </p>
        <h1 className="font-display mt-4 text-[clamp(2rem,5vw,4rem)] uppercase leading-[0.95]">
          {vacature.titel}
        </h1>
          <p className="eyebrow mt-4 opacity-70">({brancheLabel})</p>
          <p className="eyebrow mt-4 opacity-70">
            {vacature.functiegroep} in {concreet && vacature.plaats ? `${vacature.plaats}, ` : ""}
            {regioTekst(vacature)}
            {heelNederland(vacature) ? "" : ", Nederland"}
        </p>
        {concreet && typeof vacature.uurtarief === "number" && (
          <p className="eyebrow mt-4 opacity-70">Tarief: {formatTarief(vacature.uurtarief)} per uur</p>
        )}
        {concreet && vacature.reagerenTot && (
          <p className="eyebrow mt-4 opacity-70">
            Reageren kan tot{" "}
            <time dateTime={vacature.reagerenTot}>{formatDatum(`${vacature.reagerenTot}T12:00:00Z`)}</time>
          </p>
        )}
        {vacature.geplaatst && (
          <p className="eyebrow mt-4 opacity-70">
            Geplaatst op{" "}
            <time dateTime={vacature.geplaatst}>{formatDatum(vacature.geplaatst)}</time>
          </p>
        )}
      </div>

      {/* Witregels uit Sanity worden alinea's, losse enters blijven nieuwe regels. */}
      <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed opacity-80">
        {(vacature.beschrijving ?? "")
          .split(/\n\s*\n/)
          .map((alinea) => alinea.trim())
          .filter(Boolean)
          .map((alinea, i) => (
            <p key={i} className="whitespace-pre-line">
              {alinea}
            </p>
          ))}
      </div>

      {vacature.status === "open" && <Sollicitatie slug={vacature.slug} titel={vacature.titel} />}

      {vacature.status !== "open" && (
        <p className="mt-10 max-w-2xl opacity-80">
          Deze opdracht is vervuld. Bekijk de{" "}
          <Link href="/opdrachten" className="text-accent underline hover:no-underline">
            actuele opdrachten
          </Link>{" "}
          of{" "}
          <Link href="/contact" className="text-accent underline hover:no-underline">
            neem contact met ons op
          </Link>
          .
        </p>
      )}
    </Container>
  );
}
