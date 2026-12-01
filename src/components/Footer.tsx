import Link from "next/link";
import { Container } from "@/components/Container";
import { CookieSettingsButton } from "@/components/CookieConsent";
import { LINKEDIN_URL } from "@/lib/seo";
import { SECTOREN } from "@/lib/types";
import type { SiteSettings } from "@/lib/types";

export function Footer({ settings, heeftKennis = false }: { settings: SiteSettings; heeftKennis?: boolean }) {
  return (
    <footer className="border-t-2 border-accent bg-panel text-foreground">
      <Container className="grid gap-10 py-12 md:grid-cols-3">
        <div>
          <div className="font-display text-lg uppercase">{settings.bedrijfsnaam}</div>
          <p className="eyebrow mt-3 max-w-xs opacity-70">Connecting Winners in Technology</p>
        </div>

        <div className="font-mono text-xs uppercase tracking-widest">
          <div className="eyebrow mb-3 text-accent">[ Branches ]</div>
          <ul className="space-y-1 opacity-80">
            {SECTOREN.map((sector) => (
              <li key={sector}>{sector}</li>
            ))}
          </ul>
        </div>

        <div className="font-mono text-xs uppercase tracking-widest">
          <div className="eyebrow mb-3 text-accent">[ Contact ]</div>
          <ul className="space-y-1 opacity-80">
            <li>{settings.contact.email}</li>
            <li>{settings.contact.telefoon}</li>
            <li>{settings.contact.adres}</li>
          </ul>
          <ul className="mt-6 space-y-1 normal-case tracking-normal">
            <li>
              <Link href="/opdrachten" className="inline-block py-1.5 hover:text-accent">
                Bekijk opdrachten →
              </Link>
            </li>
            <li>
              <Link href="/contact" className="inline-block py-1.5 hover:text-accent">
                Neem contact op →
              </Link>
            </li>
            {heeftKennis && (
              <li>
                <Link href="/kennis" className="inline-block py-1.5 hover:text-accent">
                  Kennis en tips →
                </Link>
              </li>
            )}
            <li>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 hover:text-accent">
                Volg ons op LinkedIn →
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="eyebrow border-t border-line/40 py-3 text-center opacity-60">
        © {new Date().getFullYear()} {settings.bedrijfsnaam} | KVK {settings.kvk} |{" "}
        <Link href="/privacyverklaring" className="underline hover:text-accent">
          Privacyverklaring
        </Link>{" "}
        | <CookieSettingsButton className="uppercase" />
      </div>
    </footer>
  );
}
