import AgentsClient from "./AgentsClient";
import { agentsCopy } from "@/lib/i18n/agents";
import { alternatesFor } from "@/lib/i18n/seo";
import { fetchBuildings } from "@/lib/monday";

// Agent network landing page (beta). Kept out of search engines and the
// sitemap until it leaves beta, so it can change freely while it is tested.
export function generateMetadata({ params }) {
  const a = agentsCopy(params.lang);
  return {
    title: { absolute: a.metaTitle },
    description: a.metaDesc,
    alternates: alternatesFor(params.lang, "/agents"),
    robots: { index: false, follow: false },
  };
}

export const dynamic = "force-dynamic";

// Real apartments from the live inventory, for the "day on the job" strip:
// photos only — no names, streets or prices — so nothing here identifies a
// building to someone browsing the page.
async function apartmentPhotos() {
  try {
    const buildings = await fetchBuildings();
    const photos = buildings
      .map(b => b.photoGallery?.[1] || b.photoGallery?.[0])
      .filter(u => typeof u === "string" && u.startsWith("https://"));
    // A fresh handful per day, not the same four forever.
    const day = Math.floor(Date.now() / 86400000);
    const out = [];
    for (let i = 0; i < photos.length && out.length < 4; i++) {
      const p = photos[(i * 37 + day) % photos.length];
      if (!out.includes(p)) out.push(p);
    }
    return out;
  } catch {
    return [];
  }
}

export default async function AgentsPage() {
  return <AgentsClient photos={await apartmentPhotos()} />;
}
