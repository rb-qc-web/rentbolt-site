import { localizeBuilding } from "@/lib/i18n/names";
import { fetchBuildingBySlug } from "@/lib/monday";
import { notFound, permanentRedirect } from "next/navigation";
import BuildingDetailClient from "./BuildingDetailClient";
import { BuildingLd } from "@/app/components/StructuredData";
import { getDict } from "@/lib/i18n";
import { alternatesFor } from "@/lib/i18n/seo";
import { money, bedsLong } from "@/lib/i18n/format";

// Render on-demand instead of pre-building all pages (faster build)
// Aligned with the 10-minute data cron so pricing and status don't go stale.
// Rendered on every request from the saved copy in Redis (fast; monday is
// never contacted from here). Pages used to be built ahead of time, and a page
// built while the data was unavailable stayed empty for up to an hour — that
// is how /apartments/montreal showed "0 buildings".
export const dynamic = "force-dynamic";
export const dynamicParams = true;

// Dynamic metadata for SEO
export async function generateMetadata({ params }) {
  const building = localizeBuilding(params.lang, await fetchBuildingBySlug(params.slug));
  if (!building) return {};

  const lang = params.lang;
  const t = getDict(lang);
  const bedLabel = bedsLong(t, building.bedrooms).replace(/ · /g, ", ");
  const city = t.cities[building.city] || building.city;

  const streetAddr = building.publicName || building.name;
  return {
    title: t.listing.metaTitle(streetAddr, city),
    description: t.listing.metaDesc(bedLabel, streetAddr, city),
    alternates: alternatesFor(lang, `/buildings/${building.slug}`),
    openGraph: {
      title: `${streetAddr} | RentBolt`,
      // No price claim when there is no price: this used to read
      // "starting at $undefined/mo" for buildings without one.
      description: building.startingPrice > 0
        ? t.listing.ogDesc(money(lang, building.startingPrice), city)
        : t.listing.metaDesc(bedLabel, streetAddr, city),
      images: building.photoUrl ? [{ url: building.photoUrl }] : [],
    },
  };
}

export default async function BuildingPage({ params }) {
  const building = localizeBuilding(params.lang, await fetchBuildingBySlug(params.slug));
  if (!building) notFound();
  // An older address for this building (it was renamed): send people and
  // search engines to the current one.
  if (building.slug !== params.slug) {
    permanentRedirect(`${params.lang === "en" ? "" : `/${params.lang}`}/buildings/${building.slug}`);
  }

  return (
    <>
      <BuildingLd building={building} lang={params.lang} />
      <BuildingDetailClient building={building} />
    </>
  );
}
