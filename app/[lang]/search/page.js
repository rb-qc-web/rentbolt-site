import { localizeBuildings } from "@/lib/i18n/names";
import { Suspense } from "react";
import { fetchBuildings } from "@/lib/monday";
import SearchClient from "./SearchClient";
import { getDict } from "@/lib/i18n";
import { alternatesFor } from "@/lib/i18n/seo";

// Rendered per request. The page was previously cached for an hour, so a
// building marked Leased in Monday could keep appearing long after the Redis
// data had updated — the data was fresh, the HTML was not. Monday is never hit
// directly here; fetchBuildings reads the Redis cache, so this stays cheap.
export const dynamic = "force-dynamic";

export function generateMetadata({ params }) {
  const t = getDict(params.lang);
  return {
    title: { absolute: t.search.metaTitle },
    description: t.search.metaDesc,
    alternates: alternatesFor(params.lang, "/search"),
  };
}

function toQuery(sp) {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(sp || {})) {
    if (Array.isArray(v)) v.forEach(x => q.append(k, x)); else if (v != null) q.set(k, v);
  }
  return q.toString();
}

export default async function SearchPage({ params, searchParams }) {
  const buildings = localizeBuildings(params.lang, await fetchBuildings());
  // Only buildings with valid coordinates can render on the map
  const mappable = buildings.filter(b => b.lat && b.lng && b.lat !== 0 && b.lng !== 0);
  return (
    <Suspense fallback={null}>
      <SearchClient buildings={mappable} totalCount={buildings.length} initialQuery={toQuery(searchParams)} />
    </Suspense>
  );
}
