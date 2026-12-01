import { gewijzigdeUrls, meldAan } from "@/lib/indexnow";

// Wordt elke dag aangeroepen door Vercel Cron (zie vercel.json).
// Is CRON_SECRET ingesteld in Vercel, dan stuurt Vercel die mee en controleren we
// hem. Zo niet, dan alleen aanroepen van Vercel Cron zelf. Misbruik kan weinig
// kwaad: er worden alleen eigen, recent gewijzigde pagina's aangemeld.
function magAanroepen(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (secret) return request.headers.get("authorization") === `Bearer ${secret}`;
  return (request.headers.get("user-agent") ?? "").startsWith("vercel-cron/");
}

export async function GET(request: Request) {
  if (!magAanroepen(request)) return new Response("Niet toegestaan", { status: 401 });

  try {
    const urls = await gewijzigdeUrls();
    if (urls.length === 0) return Response.json({ aangemeld: 0 });
    const status = await meldAan(urls);
    console.log(`IndexNow: ${urls.length} pagina's aangemeld, antwoord ${status}`, urls);
    return Response.json({ aangemeld: urls.length, status, urls });
  } catch (error) {
    console.error("IndexNow mislukt:", error);
    return Response.json({ fout: "IndexNow mislukt" }, { status: 500 });
  }
}
