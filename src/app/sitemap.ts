import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { getVacatures } from "@/lib/vacatures";
import { getArtikelen } from "@/lib/artikelen";

// Elk uur opnieuw opbouwen, zodat nieuwe vacatures uit Sanity vanzelf meekomen.
export const revalidate = 3600;

const PAGINAS = ["", "/opdrachtgevers", "/zzpers", "/opdrachten", "/over-ons", "/contact", "/privacyverklaring"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Zelfde bron als de site: alleen vacatures die online staan in de Studio.
  const vacatures = await getVacatures();
  const artikelen = await getArtikelen();

  return [
    ...PAGINAS.map((pad) => ({ url: `${SITE_URL}${pad}` })),
    ...vacatures.map((vacature) => ({ url: `${SITE_URL}/opdrachten/${vacature.slug}` })),
    // Kennis alleen opnemen als er artikelen zijn (anders is /kennis leeg).
    ...(artikelen.length > 0 ? [{ url: `${SITE_URL}/kennis` }] : []),
    ...artikelen.map((artikel) => ({
      url: `${SITE_URL}/kennis/${artikel.slug}`,
      lastModified: artikel.bijgewerktOp ?? artikel.gepubliceerdOp,
    })),
  ];
}
