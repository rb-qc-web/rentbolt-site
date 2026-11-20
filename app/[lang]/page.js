import { fetchBuildings, fetchCities } from "@/lib/monday";
import HomeClient from "./HomeClient";
import { alternatesFor } from "@/lib/i18n/seo";

// ISR: revalidate building data every 15 minutes
// Aligned with the 10-minute data cron.
export const revalidate = 600;

// Title and description come from the layout; the home page only adds its own
// canonical and language alternates. They are set per page rather than in the
// layout because a page without its own would otherwise inherit the home
// page's canonical.
export function generateMetadata({ params }) {
  return { alternates: alternatesFor(params.lang, "/") };
}

export default async function HomePage() {
  const buildings = await fetchBuildings();
  const cities = await fetchCities();

  return <HomeClient buildings={buildings} cities={cities} />;
}
