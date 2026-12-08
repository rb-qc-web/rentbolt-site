import { localizeBuildings } from "@/lib/i18n/names";
import { fetchBuildings, fetchCities } from "@/lib/monday";
import HomeClient from "./HomeClient";
import { alternatesFor } from "@/lib/i18n/seo";

// Rendered on every request from the saved copy in Redis (fast; monday is
// never contacted from here). Pages used to be built ahead of time, and a page
// built while the data was unavailable stayed empty for up to an hour — that
// is how /apartments/montreal showed "0 buildings".
export const dynamic = "force-dynamic";

// Title and description come from the layout; the home page only adds its own
// canonical and language alternates. They are set per page rather than in the
// layout because a page without its own would otherwise inherit the home
// page's canonical.
export function generateMetadata({ params }) {
  return { alternates: alternatesFor(params.lang, "/") };
}

export default async function HomePage({ params }) {
  const buildings = localizeBuildings(params.lang, await fetchBuildings());
  const cities = await fetchCities();

  return <HomeClient buildings={buildings} cities={cities} />;
}
