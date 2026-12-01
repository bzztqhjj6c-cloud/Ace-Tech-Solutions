import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { DOELGROEP_LABEL, formatDatum, getArtikelen } from "@/lib/artikelen";
import { PREMIUM_TILE_STYLE } from "@/lib/premiumStyle";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata() {
  const artikelen = await getArtikelen();
  return {
    ...pageMetadata({
      title: "Kennis | Ace Flex Solutions",
      description:
        "Artikelen voor zzp'ers en opdrachtgevers in de procesindustrie: over opdrachten, starten als zzp'er en technisch personeel inhuren.",
      path: "/kennis",
    }),
    // Zonder artikelen is de pagina (nog) leeg: dan niet laten indexeren.
    ...(artikelen.length === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function KennisPage() {
  const artikelen = await getArtikelen();

  return (
    <>
      <PageHero
        eyebrow="Kennis"
        title="Kennis en tips"
        intro="Praktische artikelen voor zzp'ers en opdrachtgevers in de procesindustrie."
      />

      <Container className="py-16 md:py-24">
        {artikelen.length === 0 ? (
          <p className="max-w-2xl text-lg opacity-80">
            Binnenkort verschijnen hier de eerste artikelen. Heb je nu al een vraag?{" "}
            <Link href="/contact" className="text-accent underline hover:no-underline">
              Neem contact op
            </Link>
            .
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {artikelen.map((artikel) => (
              <ScrollReveal key={artikel.slug} className="h-full">
                <Link
                  href={`/kennis/${artikel.slug}`}
                  className="group flex h-full flex-col border border-accent/30 p-6 transition-all hover:-translate-y-0.5 hover:border-accent"
                  style={PREMIUM_TILE_STYLE}
                >
                  <p className="eyebrow text-accent">{DOELGROEP_LABEL[artikel.doelgroep ?? "iedereen"]}</p>
                  <h2 className="font-display mt-3 hyphens-auto text-xl uppercase leading-tight tracking-wide [overflow-wrap:anywhere] group-hover:text-accent">
                    {artikel.titel}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed opacity-80">{artikel.samenvatting}</p>
                  <p className="eyebrow mt-5 opacity-60">
                    <time dateTime={artikel.gepubliceerdOp}>{formatDatum(artikel.gepubliceerdOp)}</time>
                  </p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        )}
      </Container>
    </>
  );
}
