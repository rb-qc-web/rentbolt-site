// Redirects from the old WordPress site (www.rentbolt.ca, before Dec 2026).
//
// Every old address lived under /index.php/... and is now sent, with a
// permanent (301) redirect, to the closest page on the new site, so visitors
// and Google following an old link never land on "page not found", and the
// old pages' search ranking carries over.
//
// Old property pages were single units ("2-bed-1-bath-rue-tupper") that no
// longer exist one-for-one, so they go to the listing search. Old city and
// neighbourhood pages go to the matching city. Anything else from the old
// site goes to the home page.

// Old city slug -> new city page slug.
const CITY = {
  montreal: "montreal", westmount: "montreal", "cote-saint-luc": "montreal",
  brossard: "montreal", "pointe-claire": "montreal", longueuil: "montreal",
  "montreal-west": "montreal", laval: "montreal", beloeil: "montreal", quebec: "montreal",
  ottawa: "ottawa", gatineau: "ottawa",
  toronto: "toronto", brampton: "toronto", burlington: "toronto", oakville: "toronto",
  hamilton: "toronto", grimsby: "toronto", "st-catharines": "toronto", "quinte-west": "toronto",
  mississauga: "mississauga",
  ajax: "ajax",
  london: "london", stratford: "london",
  kitchener: "kitchener-waterloo", waterloo: "kitchener-waterloo", guelph: "kitchener-waterloo",
};

// Old neighbourhood slug -> new city page slug.
const AREA = {
  // Montréal and around
  downtown: "montreal", "saint-henri": "montreal", "ville-marie": "montreal", griffintown: "montreal",
  "cote-saint-luc": "montreal", lachine: "montreal", brossard: "montreal", ndg: "montreal",
  lasalle: "montreal", verdun: "montreal", rosemont: "montreal", "ville-emard": "montreal",
  "concordia-uni": "montreal", westmount: "montreal", fabreville: "montreal",
  plateau: "montreal", "laval-des-rapides": "montreal", "rosemont-petite-patrie": "montreal",
  // Ottawa–Gatineau
  "centretown-west": "ottawa", westboro: "ottawa", centretown: "ottawa", "lower-town": "ottawa",
  "sandy-hill": "ottawa", carlington: "ottawa", "woodroffe-lincoln-heights": "ottawa",
  "crystal-bay-lakeview-park-britannia-village": "ottawa", iris: "ottawa", aylmer: "ottawa",
  overbrook: "ottawa", cummings: "ottawa",
  // GTA and Golden Horseshoe
  streetsville: "mississauga", bramalea: "toronto", rosedale: "toronto", "riverdale-west": "toronto",
  dundas: "toronto", "kirkendall-north": "toronto", raleigh: "toronto", corktown: "toronto",
  huntington: "toronto", vincent: "toronto", lakeport: "toronto", lakeview: "toronto",
  // London
  highland: "london", "west-london": "london", auditorium: "london",
  // Kitchener–Waterloo–Guelph
  "onward-willow": "kitchener-waterloo", "bridgeport-west": "kitchener-waterloo",
  "university-district": "kitchener-waterloo",
};

// Old regular pages that have a clear new home. Everything else -> home page.
const PAGES = {
  landlords: "/landlords", "lease-with-bolt": "/landlords", advertise: "/landlords",
  "become-a-host": "/landlords", "partners-module": "/landlords",
  "contact-us": "/contact", "contact-us-2": "/contact",
  "advanced-search": "/search", "search-results": "/search", "half-search": "/search",
  "listing-map-fullscreen": "/search", "listing-map-standard": "/search", "listing-sticky-map": "/search",
  "1-bedroom-montreal": "/apartments/montreal", "1-bedroom-apartment-montreal": "/apartments/montreal",
  "dashboard-favorite-properties": "/saved",
  "privacy-policy-2": "/privacy", "privacy-policy": "/privacy",
  "terms-and-coditions": "/terms", "terms-and-conditions": "/terms",
};

function oldSiteRedirects() {
  const out = [];
  // Both /index.php/... (how the old site linked everything) and the same
  // paths without it, in case any were shared that way.
  for (const prefix of ["/index.php", ""]) {
    for (const [from, to] of Object.entries(CITY)) {
      out.push({ source: `${prefix}/city/${from}`, destination: `/apartments/${to}`, permanent: true });
    }
    for (const [from, to] of Object.entries(AREA)) {
      out.push({ source: `${prefix}/area/${from}`, destination: `/apartments/${to}`, permanent: true });
    }
    out.push({ source: `${prefix}/city/:rest*`, destination: "/", permanent: true });
    out.push({ source: `${prefix}/area/:rest*`, destination: "/search", permanent: true });
    out.push({ source: `${prefix}/properties/:rest*`, destination: "/search", permanent: true });
  }
  for (const [from, to] of Object.entries(PAGES)) {
    out.push({ source: `/index.php/${from}`, destination: to, permanent: true });
  }
  // Every other old address (demo pages, dashboards, blog posts, tags).
  out.push({ source: "/index.php", destination: "/", permanent: true });
  out.push({ source: "/index.php/:rest*", destination: "/", permanent: true });
  return out;
}

module.exports = { oldSiteRedirects };
