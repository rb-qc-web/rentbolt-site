import { localizeBuildings } from "@/lib/i18n/names";
import { notFound } from "next/navigation";
import { fetchBuildings } from "@/lib/monday";
import { meta } from "@/lib/brand";
import { getBuildingPhoto } from "@/lib/cityPhotos";
import { SiteHeader, SiteFooter } from "@/app/components/SiteChrome";
import FavouriteButton from "@/app/components/FavouriteButton";
import { CITY_PAGES, getCityPage } from "@/lib/cityContent";
import { getDict, localePath } from "@/lib/i18n";
import { localizeCityPage, localizedKnowBlocks } from "@/lib/i18n/cities";
import { alternatesFor, absoluteUrl } from "@/lib/i18n/seo";
import { money, num, bedsShort } from "@/lib/i18n/format";
import { CityLd } from "./CityLd";
import "./city.css";

// A real page per city, which /search?city=X could never be: that URL is the
// same document with a filter — same title, same text — so Google collapses
// seven markets into one page and the site ranks for none of
// "apartments for rent in <city>".
//
// Server-rendered on purpose. The copy has to be in the HTML a crawler
// receives, not assembled after hydration.
// Rendered on every request from the saved copy in Redis (fast; monday is
// never contacted from here). Pages used to be built ahead of time, and a page
// built while the data was unavailable stayed empty for up to an hour — that
// is how /apartments/montreal showed "0 buildings".
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const lang = params.lang;
  const page = localizeCityPage(getCityPage(params.city), lang);
  if (!page) return {};
  const c = getDict(lang).city;

  const buildings = await cityBuildings(page.city, params.lang);
  const from = lowestPrice(buildings);

  // The description carries a real figure where there is one — a count and a
  // price are what make a result worth clicking over six identical ones.
  const desc = c.metaDesc(page.display, buildings.length, from ? money(lang, from) : null);
  const path = `/apartments/${page.slug}`;

  return {
    title: c.metaTitle(page.headline),
    description: desc,
    alternates: alternatesFor(lang, path),
    openGraph: {
      title: `${page.headline} | RentBolt`,
      description: desc,
      url: absoluteUrl(lang, path),
      type: "website",
    },
  };
}

async function cityBuildings(city, lang) {
  try {
    const all = localizeBuildings(lang, await fetchBuildings());
    return all.filter(b => b.city === city);
  } catch {
    return [];
  }
}

const lowestPrice = (list) => {
  const p = list.map(b => Number(b.startingPrice)).filter(n => n > 0);
  return p.length ? Math.min(...p) : null;
};

export default async function CityPage({ params }) {
  const lang = params.lang;
  const page = localizeCityPage(getCityPage(params.city), lang);
  if (!page) notFound();
  const t = getDict(lang);
  const c = t.city;
  const lp = (path) => localePath(lang, path);

  const buildings = await cityBuildings(page.city, params.lang);
  const from = lowestPrice(buildings);

  // Every figure on this page is read from the live listings rather than
  // written into the copy, so the page cannot quietly go stale.
  const neighbourhoods = [...new Set(buildings.map(b => b.neighbourhood).filter(Boolean))].sort();
  const bedSet = [...new Set(buildings.flatMap(b => b.bedrooms || []))].sort((a, b) => a - b);
  const featured = [...buildings]
    .sort((a, b) => (b.photoGallery?.length || 0) - (a.photoGallery?.length || 0))
    .slice(0, 12);

  const searchHref = `${lp("/search")}?city=${encodeURIComponent(page.city)}`;
  const know = localizedKnowBlocks(page, lang);
  // "in Montréal" for Quebec, "in Ontario" for the rest — the rules described
  // are provincial, and Montréal is the only Quebec market.
  const knowWhere = page.province === "Quebec" ? c.inCity(page.display) : c.inOntario;

  return (
    <>
      <CityLd page={page} buildings={buildings} from={from} lang={lang} />
      <SiteHeader />

      <main className="ct-wrap">
        <nav className="ct-crumbs" aria-label="Breadcrumb">
          <a href={lp("/")}>{c.home}</a>
          <span aria-hidden="true">›</span>
          <span>{page.display}</span>
        </nav>

        <header className="ct-hero">
          <h1>{page.headline}</h1>
          <p className="ct-blurb">{page.blurb}</p>

          <div className="ct-stats">
            <div>
              <strong>{buildings.length}</strong>
              <span>{c.buildingsListed(buildings.length)}</span>
            </div>
            {from && (
              <div>
                <strong>{money(lang, from)}</strong>
                <span>{c.startingRent}</span>
              </div>
            )}
            {neighbourhoods.length > 0 && (
              <div>
                <strong>{neighbourhoods.length}</strong>
                <span>{c.neighbourhoods(neighbourhoods.length)}</span>
              </div>
            )}
            <div>
              <strong>{money(lang, 0)}</strong>
              <span>{c.costToRenters}</span>
            </div>
          </div>

          <a className="ct-cta" href={searchHref}>
            {c.seeAll(page.display)}
          </a>
        </header>

        <section className="ct-intro">
          {page.intro.map((para, i) => <p key={i}>{para}</p>)}
        </section>

        {featured.length > 0 && (
          <section className="ct-section">
            <h2>{c.available(page.display)}</h2>
            <div className="ct-grid">
              {featured.map(b => (
                <a key={b.id} className="ct-card" href={lp(`/buildings/${b.slug}`)}>
                  <div className="ct-card-photo">
                    <img src={getBuildingPhoto(b)} alt={`${b.publicName || b.name}, ${page.display}`} loading="lazy" />
                    <FavouriteButton id={b.id} className="ct-card-fav" />
                  </div>
                  <div className="ct-card-body">
                    {b.neighbourhood && <p className="ct-card-hood">{b.neighbourhood}</p>}
                    <h3>{b.publicName || b.name}</h3>
                    {b.bedrooms?.length > 0 && (
                      <p className="ct-card-beds">
                        {bedsShort(t, b.bedrooms)}
                      </p>
                    )}
                    <p className="ct-card-price">
                      {b.startingPrice > 0
                        ? c.cardFrom(money(lang, b.startingPrice))
                        : t.units.contactForPricing}
                    </p>
                  </div>
                </a>
              ))}
            </div>
            {buildings.length > featured.length && (
              <a className="ct-more" href={searchHref}>
                {c.viewAll(num(lang, buildings.length), page.display)}
              </a>
            )}
          </section>
        )}

        {neighbourhoods.length > 0 && (
          <section className="ct-section">
            <h2>{c.hoodsTitle(page.display)}</h2>
            <p className="ct-lead">
              {c.hoodsLead}
            </p>
            <ul className="ct-hoods">
              {neighbourhoods.map(h => (
                <li key={h}>
                  <a href={`${searchHref}&hood=${encodeURIComponent(h)}`}>{h}</a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {bedSet.length > 0 && (
          <section className="ct-section">
            <h2>{c.bySize(page.display)}</h2>
            <ul className="ct-beds">
              {bedSet.map(n => (
                <li key={n}>
                  <a href={`${searchHref}&beds=${n === 0 ? 0 : Math.min(n, 3)}`}>
                    {c.sizeLink(n, page.display)}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="ct-section">
          <h2>{c.knowTitle(knowWhere)}</h2>
          <div className="ct-know">
            {know.map(k => (
              <div key={k.h}>
                <h3>{k.h}</h3>
                <p>{k.p}</p>
              </div>
            ))}
          </div>
          <p className="ct-note">
            {c.note}
          </p>
        </section>

        <section className="ct-section">
          <h2>{c.faqTitle}</h2>
          <div className="ct-faq">
            {page.faqs.map(f => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="ct-end">
          <h2>{c.endTitle}</h2>
          <p>
            {c.endText(page.display)}
          </p>
          <a className="ct-cta" href={lp("/find-a-place")}>{c.endCta}</a>
        </section>

        <nav className="ct-other" aria-label="Other cities">
          <h2>{c.otherTitle}</h2>
          <ul>
            {CITY_PAGES.filter(o => o.slug !== page.slug).map(o => (
              <li key={o.slug}>
                <a href={lp(`/apartments/${o.slug}`)}>{c.otherLink(t.cities[o.city] || o.display)}</a>
              </li>
            ))}
          </ul>
        </nav>
      </main>

      <SiteFooter />
    </>
  );
}
