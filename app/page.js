import { fetchBuildings, fetchCities } from "@/lib/monday";
import HomeClient from "./HomeClient";

// Rendered on every request from the saved copy in Redis (fast; monday is
// never contacted from here). Pages used to be built ahead of time, and a page
// built while the data was unavailable stayed empty for up to an hour — that
// is how /apartments/montreal showed "0 buildings".
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const buildings = await fetchBuildings();
  const cities = await fetchCities();

  return <HomeClient buildings={buildings} cities={cities} />;
}
