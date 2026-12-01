import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextComponents } from "next-sanity";
import { AANSPREEKPUNT } from "@/components/Aanspreekpunt";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { DOELGROEP_LABEL, formatDatum, getArtikel, getArtikelen } from "@/lib/artikelen";
import { PREMIUM_CTA_STYLE } from "@/lib/premiumStyle";
import { LOGO_URL, SITE_NAME, SITE_URL, kortIn, pageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateStaticParams() {
  const artikelen = await getArtikelen();
  return artikelen.map((artikel) => ({ slug: artikel.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artikel = await getArtikel(slug);
  if (!artikel) return {};
  return pageMetadata({
    title: `${artikel.titel} | ${SITE_NAME}`,
    description: kortIn(artikel.samenvatting),
    path: `/kennis/${artikel.slug}`,
  });
}

// Opmaak van de artikeltekst in de huisstijl.
const componenten: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mt-5 text-lg leading-relaxed opacity-90">{children}</p>,
    h2: ({ children }) => (
      <h2 className="font-display mt-12 text-2xl uppercase leading-tight tracking-wide">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-display mt-8 text-lg uppercase leading-tight tracking-wide text-accent">{children}</h3>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mt-5 list-disc space-y-2 pl-6 text-lg leading-relaxed opacity-90 marker:text-accent">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="mt-5 list-decimal space-y-2 pl-6 text-lg leading-relaxed opacity-90 marker:text-accent">{children}</ol>
    ),
  },
  marks: {
    link: ({ value, children }) => {
      const href: string = value?.href ?? "#";
      const extern = /^https?:\/\//.test(href) && !href.startsWith(SITE_URL);
      return extern ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className="text-accent underline hover:no-underline">
          {children}
        </a>
      ) : (
        <Link href={href.replace(SITE_URL, "") || "/"} className="text-accent underline hover:no-underline">
          {children}
        </Link>
      );
    },
  },
};

export default async function ArtikelPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artikel = await getArtikel(slug);
  if (!artikel) notFound();

  const url = `${SITE_URL}/kennis/${artikel.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: artikel.titel,
    description: artikel.samenvatting,
    url,
    mainEntityOfPage: url,
    datePublished: artikel.gepubliceerdOp,
    dateModified: artikel.bijgewerktOp ?? artikel.gepubliceerdOp,
    author: { "@type": "Person", name: AANSPREEKPUNT.naam },
    publisher: { "@type": "Organization", name: SITE_NAME, logo: { "@type": "ImageObject", url: LOGO_URL } },
    inLanguage: "nl-NL",
  };

  return (
    <Container className="max-w-3xl py-16 md:py-24">
      <JsonLd data={schema} />
      <Link href="/kennis" className="eyebrow hover:text-accent">
        ← Alle artikelen
      </Link>

      <p className="eyebrow mt-8 text-accent tracking-[0.2em]">
        [ {DOELGROEP_LABEL[artikel.doelgroep ?? "iedereen"]} ]
      </p>
      <h1 className="font-display mt-3 hyphens-auto text-[clamp(2rem,5vw,3.25rem)] uppercase leading-[0.95] [overflow-wrap:anywhere]">{artikel.titel}</h1>
      <p className="eyebrow mt-5 opacity-70">
        {AANSPREEKPUNT.naam} · <time dateTime={artikel.gepubliceerdOp}>{formatDatum(artikel.gepubliceerdOp)}</time>
        {artikel.bijgewerktOp && (
          <>
            {" "}· bijgewerkt <time dateTime={artikel.bijgewerktOp}>{formatDatum(artikel.bijgewerktOp)}</time>
          </>
        )}
      </p>
      {/* Losse lijn i.p.v. border-l: een rand wordt door de globale afronding een haakje. */}
      <div className="mt-8 flex gap-5">
        <span aria-hidden="true" className="w-0.5 shrink-0 bg-accent" />
        <p className="text-xl leading-relaxed opacity-90">{artikel.samenvatting}</p>
      </div>

      <div className="mt-4">{artikel.tekst && <PortableText value={artikel.tekst} components={componenten} />}</div>

      <div className="mt-16 flex flex-col gap-3 border-t border-line/40 pt-10 sm:flex-row">
        <Link
          href="/opdrachten"
          className="border-2 border-transparent px-6 py-3 text-center font-mono text-sm font-bold uppercase tracking-[0.1em] text-[#0B2038] transition-opacity hover:opacity-90"
          style={PREMIUM_CTA_STYLE}
        >
          Bekijk opdrachten
        </Link>
        <Link
          href="/contact"
          className="border-2 border-accent px-6 py-3 text-center font-mono text-sm font-bold uppercase tracking-[0.1em] text-foreground transition-colors hover:bg-accent/10"
        >
          Neem contact op
        </Link>
      </div>
    </Container>
  );
}
