import { getArtikel } from "@/lib/artikelen";
import { OG_SIZE, deelAfbeelding } from "@/lib/og";

export const alt = "Kennisartikel van Ace Flex Solutions";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artikel = await getArtikel(slug);
  return deelAfbeelding({
    label: "Kennis",
    titel: artikel?.titel ?? "Connecting Winners in Technology",
  });
}
