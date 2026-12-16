import { fetchBuildings } from "@/lib/monday";
import { CITY_PAGES } from "@/lib/cityContent";
import { LOCALES } from "@/lib/i18n/config";
import { alternatesFor, absoluteUrl } from "@/lib/i18n/seo";

// robots.txt has pointed crawlers at /sitemap.xml since launch, but no sitemap
// existed — every crawler that asked got a 404. With ~700 listings, this is the
// difference between Google finding them and Google finding the home page.
//
// Built from the saved copy on each request; see app/[lang]/page.js for why.
//
// Every page is listed once per language, and each entry names its
// counterparts in the other languages. That is the sitemap half of hreflang:
// it tells Google the /fr and /es pages are translations of the English one
// rather than three sites competing for the same search.
export const dynamic = "force-dynamic";

function entries(path, rest) {
  return LOCALES.map((lang) => ({
    url: absoluteUrl(lang, path),
    alternates: { languages: alternatesFor(lang, path).languages },
    ...rest,
  }));
}

export default async function sitemap() {
  const now = new Date();

  // No lastModified on listings on purpose. Monday is not queried for
  // updated_at — adding it means a heavier query, and query weight is what took
  // the Montreal board down. A date we cannot stand behind is worse than none:
  // claiming everything changed on every crawl teaches Google to ignore the
  // signal entirely.
  const pages = [
    ...entries("/",             { lastModified: now, changeFrequency: "daily",   priority: 1.0 }),
    ...entries("/search",       { lastModified: now, changeFrequency: "daily",   priority: 0.9 }),
    ...entries("/find-a-place", { lastModified: now, changeFrequency: "monthly", priority: 0.8 }),
    ...entries("/landlords",    { lastModified: now, changeFrequency: "monthly", priority: 0.7 }),
    ...entries("/contact",      { lastModified: now, changeFrequency: "yearly",  priority: 0.4 }),
    ...entries("/privacy",      { lastModified: now, changeFrequency: "yearly",  priority: 0.2 }),
    ...entries("/terms",        { lastModified: now, changeFrequency: "yearly",  priority: 0.2 }),
  ];

  // City pages rank for "apartments for rent in <city>", the search that
  // actually brings tenants, so they sit just below the home page.
  for (const c of CITY_PAGES) {
    pages.push(...entries(`/apartments/${c.slug}`, {
      lastModified: now, changeFrequency: "daily", priority: 0.95,
    }));
  }

  // /saved and /admin are deliberately absent: one is personal to the visitor
  // and identical for everyone who has saved nothing, the other is private.
  try {
    const buildings = await fetchBuildings();
    for (const b of buildings) {
      if (!b?.slug) continue;
      pages.push(...entries(`/buildings/${b.slug}`, { changeFrequency: "weekly", priority: 0.7 }));
    }
  } catch (err) {
    // A sitemap listing the static pages still beats a 404, so a Monday or
    // Redis failure must not take the whole file down with it.
    console.error("[sitemap] could not load buildings:", err.message);
  }

  return pages;
}
