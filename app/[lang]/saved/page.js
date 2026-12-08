import { localizeBuildings } from "@/lib/i18n/names";
import { fetchBuildings } from "@/lib/monday";
import SavedClient from "./SavedClient";
import { getDict } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export function generateMetadata({ params }) {
  return {
    title: { absolute: getDict(params.lang).saved.metaTitle },
    robots: { index: false, follow: false },
  };
}

export default async function SavedPage({ params }) {
  const buildings = localizeBuildings(params.lang, await fetchBuildings());
  // Only what the saved list needs to render.
  const slim = buildings.map(b => ({
    id: b.id,
    slug: b.slug,
    publicName: b.publicName || b.name,
    nameEn: b.nameEn || b.publicName || b.name,
    city: b.city,
    neighbourhood: b.neighbourhood || "",
    startingPrice: b.startingPrice || 0,
    bedrooms: b.bedrooms || [],
    photo: b.photoGallery?.[0] || "",
    tag: b.tag || null,
  }));
  return <SavedClient buildings={slim} />;
}
