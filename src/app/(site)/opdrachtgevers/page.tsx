import { Container } from "@/components/Container";
import { Veelgesteld, type VraagAntwoord } from "@/components/Veelgesteld";
import { pageMetadata } from "@/lib/seo";
import { PhotoHero } from "@/components/PhotoHero";
import { PREMIUM_CTA_STYLE, PREMIUM_TILE_STYLE } from "@/lib/premiumStyle";
import { ScrollReveal } from "@/components/ScrollReveal";
import { AanvraagForm } from "@/components/AanvraagForm";

// TODO: vervangen door een foto van Ace Flex Solutions zelf zodra beschikbaar.
// Rechtenvrij (Unsplash-licentie).
const HERO_IMAGE = "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=2400&q=80&fm=jpg&fit=crop";

const TELEFOON_LINK = "tel:+31615151606";
const TELEFOON_WEERGAVE = "06 15 15 16 06";

const ZO_WERKT_HET = [
  ["Je vraagt aan.", "Vul het formulier in of bel ons."],
  [
    "We bellen je zo snel mogelijk terug.",
    "We bespreken het werk, de installaties, de ploegendienst en de startdatum.",
  ],
  [
    "Je weet snel waar je aan toe bent.",
    "We vertellen je eerlijk of we iemand hebben die past en wanneer je een profiel krijgt. Hebben we niemand die past, dan zeggen we dat ook.",
  ],
  [
    "Je hebt één vast aanspreekpunt.",
    "Ook tijdens en na de inzet houden we contact met jou en met de monteur.",
  ],
];

const WAAROM_ACE_FLEX = [
  ["Flexibel inzetbaar", "Als vervanging bij ziekte of verlof, aanvulling op je team, of voor een tijdelijk project."],
  ["ÉÉN vast aanspreekpunt", "Je schakelt met dezelfde persoon, geen wisselend accountteam."],
  ["Matching op vakgebied", "We luisteren eerst naar wat er speelt en matchen op basis daarvan. Dat scheelt inwerktijd en misverstanden."],
  ["Zelfstandige professionals", "Ervaren vakmensen die snel hun weg vinden in jouw installatie. Na een korte inwerkperiode werken ze zelfstandig."],
];

const VRAGEN_OPDRACHTGEVERS: VraagAntwoord[] = [
  {
    vraag: "Wanneer kan ik bij jullie terecht?",
    antwoord:
      "Bij een storing, onderhoud of een structureel tekort aan technisch personeel. Als vervanging bij ziekte of verlof, als aanvulling op je team of voor een tijdelijk project. Ook technische projecten pakken we op, van modificaties tot onderhoudsstops.",
  },
  {
    vraag: "Hoe zorgen jullie voor een goede match?",
    antwoord:
      "We beginnen altijd met een gesprek, op afspraak. Daarin nemen we de tijd om te begrijpen wat er bij jou speelt: om welke installaties het gaat, in welke dienst er gewerkt wordt en wat voor iemand er in je team past. Kay Vente, je vaste aanspreekpunt, heeft jarenlange ervaring in deze branche en weet welke vragen ertoe doen en wat er op de vloer echt nodig is. Pas daarna zoeken we in ons netwerk naar de technicus die past. Zo voorkom je verrassingen en scheelt het inwerktijd en misverstanden.",
  },
  {
    vraag: "Hoe snel kan er een monteur starten?",
    antwoord:
      "Dat hangt af van de opdracht en wie er beschikbaar is. We bellen je zo snel mogelijk terug na je aanvraag en vertellen je dan eerlijk wanneer iemand kan starten.",
  },
  {
    vraag: "Met wie heb ik contact?",
    antwoord:
      "Met één vast aanspreekpunt. Je schakelt met dezelfde persoon, geen wisselend accountteam.",
  },
  {
    vraag: "In welke sectoren en regio werken jullie?",
    antwoord:
      "In de voedingsmiddelenindustrie, kunststofindustrie, glasindustrie, verpakkingsindustrie, kartonindustrie, energiesector, steenindustrie en procesindustrie in West-Nederland.",
  },
  {
    vraag: "Wat voor technici leveren jullie?",
    antwoord:
      "Vakmensen met jarenlange ervaring in de procesindustrie: storingsmonteurs, onderhoudsmonteurs, engineers, hoofden technische dienst en werkvoorbereiders, die de branche kennen, snel schakelen en zich zelfstandig staande houden op de vloer.",
  },
];

export const metadata = pageMetadata({
  title: "Voor opdrachtgevers | Ace Flex Solutions",
  description:
    "Storing, onderhoud of een structureel tekort aan technisch personeel. Wij zorgen dat er een monteur staat die past. Daar draait het om.",
  path: "/opdrachtgevers",
});

export default function OpdrachtgeversPage() {
  return (
    <>
      <PhotoHero
        image={HERO_IMAGE}
        imageAlt="Technicus werkt aan een complexe industriële machine"
        objectPosition="38% 42%"
        headline="Opdracht geregeld."
      >
        <p
          className="mt-6 max-w-xl text-lg leading-relaxed text-white/90"
          style={{ textShadow: "0 2px 12px rgba(0,0,0,0.7)" }}
        >
          Storing, onderhoud of een structureel tekort aan technisch personeel. Wij zorgen dat
          er een monteur staat die past. Daar draait het om.
        </p>
        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <a
            href="#aanvragen"
            className="hero-drop-in w-full px-8 py-4 text-center font-mono text-sm font-bold uppercase tracking-[0.1em] text-[#0B2038] transition-opacity hover:opacity-90 sm:w-auto md:text-base"
            style={PREMIUM_CTA_STYLE}
          >
            Monteur aanvragen
          </a>
          <a
            href={TELEFOON_LINK}
            className="hero-drop-in w-full border-2 border-accent bg-background/40 px-8 py-[14px] text-center font-mono text-sm font-bold uppercase tracking-[0.1em] text-white backdrop-blur-sm transition-colors hover:bg-accent/15 sm:w-auto md:text-base"
          >
            Haast? Bel direct: <span className="whitespace-nowrap">{TELEFOON_WEERGAVE}</span>
          </a>
        </div>
      </PhotoHero>

      <div className="border-b-2 border-line bg-panel py-16 md:py-24">
        <Container>
          <h2 className="eyebrow text-accent tracking-[0.2em]">[ Waarom Ace Flex Solutions ]</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WAAROM_ACE_FLEX.map(([title, body]) => (
              <ScrollReveal key={title} className="h-full">
                <div className="h-full border border-accent/30 p-6" style={PREMIUM_TILE_STYLE}>
                  <span className="block h-px w-10 bg-accent" />
                  <h3 className="font-display mt-4 text-lg uppercase leading-tight tracking-wide">{title}</h3>
                  <p className="mt-2 text-sm opacity-70">{body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </div>

      <div className="border-b-2 border-line py-16 md:py-24">
        <Container className="max-w-3xl">
          <p className="eyebrow text-accent tracking-[0.2em]">[ Voor opdrachtgevers ]</p>
          <div className="mt-6 space-y-6 text-lg leading-relaxed opacity-90">
            <ScrollReveal>
              <p>
              Een storing wacht niet op een geschikt moment. Een monteur die uitvalt, een
              vacature die al maanden openstaat, een ploegendienst die op omvallen staat: in de
              procesindustrie voel je dat direct op de vloer. Ace Flex Solutions zorgt dat dat
              niet gebeurt.
              </p>
            </ScrollReveal>
            <ScrollReveal>
              <p>
              We plaatsen ervaren technici bij bedrijven in de voedingsmiddelenindustrie,
              kunststofindustrie, glasindustrie, verpakkingsindustrie, kartonindustrie, energiesector,
              steenindustrie en procesindustrie in West-Nederland. Niet als
              noodgreep, maar als serieuze versterking van je technische dienst: om een gat op te
              vangen, een team tijdelijk op sterkte te brengen, of structureel meer capaciteit en
              kennis in huis te halen. Ook technische projecten pakken we op, van modificaties
              tot onderhoudsstops, met vakmensen die het project zelfstandig van begin tot eind
              kunnen dragen.
              </p>
            </ScrollReveal>
            <ScrollReveal>
              <p>
              Het gaat niet alleen om het vullen van een rooster, maar om continuïteit: fabrieken
              die blijven draaien en technische diensten die naar een hoger niveau worden getild.
              Daarvoor lever je geen willekeurige monteur, maar iemand die de branche kent, snel
              schakelt en zich zelfstandig staande houdt op de vloer.
              </p>
            </ScrollReveal>
            <ScrollReveal>
              <p>
              Ons netwerk bestaat uit vakmensen met jarenlange ervaring in de procesindustrie,
              opgebouwd via een netwerk van technici en opdrachtgevers dat we jarenlang hebben
              ontwikkeld in deze branche.
              </p>
            </ScrollReveal>
            <ScrollReveal>
              <p>
              Heb je een gat in je technische dienst, een storing die niet kan wachten, een
              project dat aandacht nodig heeft, of wil je structureel meer flexibiliteit in je
              team? Neem contact op, we denken graag mee over wat jouw fabriek nodig heeft.
              </p>
            </ScrollReveal>
          </div>
        </Container>
      </div>

      <div className="border-b-2 border-line bg-panel py-16 md:py-24">
        <Container>
          <h2 className="eyebrow text-accent tracking-[0.2em]">[ Zo werkt het ]</h2>
          {/* Tijdlijn: op mobiel verticaal, vanaf md horizontaal. De lijn loopt van
              nummer naar nummer en stopt bij de laatste stap. */}
          <ol className="mt-10 grid gap-10 md:grid-cols-4 md:gap-8">
            {ZO_WERKT_HET.map(([titel, tekst], i) => {
              const laatste = i === ZO_WERKT_HET.length - 1;
              return (
                <li key={titel}>
                  <ScrollReveal className="relative h-full pl-16 md:pl-0" vertraging={100 + i * 120}>
                  {!laatste && (
                    <>
                      <span aria-hidden="true" className="absolute left-[21px] top-12 -bottom-10 w-0.5 bg-accent/40 md:hidden" />
                      <span aria-hidden="true" className="absolute left-14 -right-8 top-[21px] hidden h-0.5 bg-accent/40 md:block" />
                    </>
                  )}
                  <span
                    aria-hidden="true"
                    className="font-display absolute left-0 top-0 flex h-11 w-11 items-center justify-center text-lg text-[#0B2038] md:static"
                    style={PREMIUM_CTA_STYLE}
                  >
                    {i + 1}
                  </span>
                  <h3 className="font-display text-lg uppercase leading-tight tracking-wide md:mt-6">{titel}</h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-75">{tekst}</p>
                  </ScrollReveal>
                </li>
              );
            })}
          </ol>
        </Container>
      </div>

      <div id="aanvragen" className="scroll-mt-20 border-b-2 border-line py-16 md:py-24">
        <Container className="max-w-3xl">
          <p className="eyebrow text-accent tracking-[0.2em]">[ Monteur aanvragen ]</p>
          <h2 className="font-display mt-2 text-3xl uppercase leading-tight tracking-wide">Monteur aanvragen</h2>
          <p className="mt-4 text-lg leading-relaxed opacity-90">
            Vul in wat je weet. De rest bespreken we aan de telefoon.
          </p>
          <ScrollReveal className="mt-8">
            <AanvraagForm />
          </ScrollReveal>
        </Container>
      </div>

      <Veelgesteld titel="Vragen van opdrachtgevers" items={VRAGEN_OPDRACHTGEVERS} animeren />

    </>
  );
}
