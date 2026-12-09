"use client";

import { useEffect, useState } from "react";
import SavedNavLink from "@/app/components/SavedNavLink";
import { getBuildingPhoto, CITY_PHOTOS as CITY_PHOTO_MAP } from "@/lib/cityPhotos";
import FindAPlaceModal from "@/components/FindAPlaceModal";
import { CITY_NAMES, CITY_PAGES } from "@/lib/cityContent";
import { SiteHeader, SiteFooter } from "@/app/components/SiteChrome";
import { useLang, useT, useLocalePath } from "@/lib/i18n/LangContext";
import { num, money, bedsLong, tagLabel } from "@/lib/i18n/format";
import { LOCALE_TAGS } from "@/lib/i18n/config";
import { MOVE_IN_KEY } from "@/lib/moveIn";

const BUDGETS = [1500, 2000, 2500, 3000, 4000];

/** The 1st of each of the next 12 months, e.g. { value: "2027-07-01", month: "July" }. */
function nextMonths(lang) {
  const fmt = new Intl.DateTimeFormat(LOCALE_TAGS[lang] || "en-CA", { month: "long", timeZone: "UTC" });
  const now = new Date();
  const out = [];
  for (let i = 1; i <= 12; i++) {
    const d = new Date(Date.UTC(now.getFullYear(), now.getMonth() + i, 1));
    out.push({ value: d.toISOString().slice(0, 10), month: fmt.format(d) });
  }
  return out;
}

function Bolt() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M13 2L4.5 13.5H11L10 22L19.5 10H13L13 2Z" fill="url(#bolt-grad)" stroke="url(#bolt-grad)" strokeLinejoin="round" strokeWidth="0.5"/>
      <defs>
        <linearGradient id="bolt-grad" x1="0" y1="0" x2="24" y2="24">
          <stop offset="0%" stopColor="#E2C87E"/>
          <stop offset="100%" stopColor="#C9A84C"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

// Line icons, consistent 1.6 stroke. Emoji were rendering differently per OS
// and read as placeholders rather than designed iconography.
const ICONS = {
  search: <path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35" />,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" /><circle cx="12" cy="12" r="3" /></>,
  doc: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M9 15h6" /></>,
  key: <><circle cx="7.5" cy="15.5" r="4.5" /><path d="M10.7 12.3 21 2" /><path d="m17 6 3 3" /></>,
};

function StepIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
         strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
  );
}

// Icons only. The words for each step live in the dictionaries (home.steps),
// in the same order.
const STEP_ICONS = ["search", "eye", "doc", "key"];

// Every city card used to point at an unfiltered /search, so clicking
// "Toronto" showed everything. They now land on that city's own page, which is
// also what gives those pages internal links from the strongest page on the site.
const CITY_SLUGS = Object.fromEntries(CITY_PAGES.map(c => [c.city, c.slug]));

// "" means every city. The label for it comes from the dictionary.
const CITY_FILTERS = ["", ...CITY_NAMES];

// City photos now in lib/cityPhotos.js

export default function HomeClient({ buildings = [], cities = [] }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeCity, setActiveCity] = useState("");
  const lang = useLang();
  const t = useT();
  const h = t.home;
  const lp = useLocalePath();
  const [modalOpen, setModalOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openStep, setOpenStep] = useState(null);
  // Built after mount: "next 12 months" depends on today's date, and the
  // server's clock and time zone are not the visitor's.
  const [moveInMonths, setMoveInMonths] = useState([]);
  useEffect(() => { setMoveInMonths(nextMonths(lang)); }, [lang]);
  // Brand hero image. Deliberately a styled lifestyle shot rather than a real
  // listing — it sets the tone, it is not presented as a specific unit.
  const heroPhotos = ["/hero-apartment.jpg"];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);

    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".rb-reveal").forEach(el => obs.observe(el));

    return () => { window.removeEventListener("scroll", onScroll); obs.disconnect(); };
  }, []);

  const displayBuildings = activeCity === ""
    ? buildings.slice(0, 12)
    : buildings.filter(b => b.city === activeCity).slice(0, 12);

  // City listing counts
  const cityCounts = buildings.reduce((acc, b) => {
    acc[b.city] = (acc[b.city] || 0) + 1;
    return acc;
  }, {});

  return (
    <>
      <SiteHeader variant="hero" />
      {/* HERO */}
      <section className={`rb-hero${heroPhotos.length ? " rb-hero-split" : ""}`}>
        <div className="rb-hero-container">
          <div className="rb-hero-badge">
            <span className="dot"></span>
            {h.badge}
          </div>
          <h1>{h.h1a}<br/><span className="accent">{h.h1b}</span></h1>
          <p className="rb-hero-desc">
            {h.heroDesc}
          </p>

          <form className="rb-search rb-search-4" onSubmit={(e) => {
            e.preventDefault();
            const f = e.target;
            const q = new URLSearchParams();
            if (f.city.value) q.set("city", f.city.value);
            if (f.beds.value !== "") q.set("beds", f.beds.value);
            // The search page reads a range; "up to" is a range from zero.
            if (f.budget.value) { q.set("min", "0"); q.set("max", f.budget.value); }
            // No listing carries an availability date, so the move-in date
            // filters nothing: it is remembered and pre-fills the visit and
            // find-a-place forms, where the team does use it.
            try {
              if (f.movein.value) localStorage.setItem(MOVE_IN_KEY, f.movein.value);
              else localStorage.removeItem(MOVE_IN_KEY);
            } catch { /* storage blocked: the date is simply not carried */ }
            const qs = q.toString();
            window.location.href = qs ? `${lp("/search")}?${qs}` : lp("/search");
          }}>
            <div className="rb-search-field">
              <label htmlFor="hs-city">{h.cityLabel}</label>
              <select name="city" id="hs-city">
                <option value="">{t.cities.all}</option>

                {/* value is the data city, label is what people read */
                 CITY_PAGES.map(c => <option key={c.slug} value={c.city}>{t.cities[c.city] || c.display}</option>)}
              </select>
            </div>
            <div className="rb-search-field">
              <label htmlFor="hs-beds">{h.bedsLabel}</label>
              <select name="beds" id="hs-beds" defaultValue="">
                <option value="">{h.anyBeds}</option>
                <option value="0">{t.units.studio}</option>
                {[1, 2, 3].map(n => <option key={n} value={n}>{h.bedOption(n)}</option>)}
              </select>
            </div>
            <div className="rb-search-field">
              <label htmlFor="hs-budget">{h.budgetLabel}</label>
              <select name="budget" id="hs-budget" defaultValue="">
                <option value="">{h.anyBudget}</option>
                {BUDGETS.map(n => <option key={n} value={n}>{h.upTo(money(lang, n))}</option>)}
              </select>
            </div>
            <div className="rb-search-field">
              <label htmlFor="hs-movein">{h.moveInLabel}</label>
              <select name="movein" id="hs-movein" defaultValue="">
                <option value="">{h.anyTime}</option>
                {moveInMonths.map(m => <option key={m.value} value={m.value}>{h.firstOf(m.month)}</option>)}
              </select>
            </div>
            <button className="rb-search-btn" type="submit">{h.startSearch}</button>
          </form>
          <p style={{marginTop: "16px", fontSize: "14px", color: "rgba(255,255,255,0.55)"}}>
            {h.notSure}{" "}
            <a href={lp("/find-a-place")} style={{color: "rgba(255,255,255,0.85)", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "3px"}}>
              {h.tellUs}
            </a>
          </p>

        </div>

        {/* Photo panel. Desktop only — mobile keeps the original single-column
            hero, since the empty right side was a desktop-only problem. */}
        {heroPhotos.length > 0 && (
          <div className="rb-hero-photo" aria-hidden="true">
            <img src={heroPhotos[0]} alt="" className="on" />
          </div>
        )}
      </section>

      {/* KEY FIGURES — moved out of the hero so the navy block stays compact */}
      <div className="rb-figures">
        <div className="rb-figures-inner">
          <div className="rb-figure">
            <div className="num">{h.figures.listingsNum}</div>
            <div className="label">{h.figures.listings}</div>
          </div>
          <div className="rb-figure">
            <div className="num">7</div>
            <div className="label">{h.figures.cities}</div>
          </div>
          <div className="rb-figure">
            <div className="num">80+</div>
            <div className="label">{h.figures.advisors}</div>
          </div>
          <div className="rb-figure">
            <div className="num">4.8 ⭐</div>
            <div className="label">{h.figures.reviews}</div>
          </div>
        </div>
      </div>

      {/* TRUST — what we actually do, rather than press mentions */}
      <div className="rb-trust">
        <div className="rb-trust-inner">
          <div className="rb-tpoint">
            <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            <span>{h.trust[0]}</span>
          </div>
          <div className="rb-tpoint">
            <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="m9 12.5 2 2 4-4"/>
            </svg>
            <span>{h.trust[1]}</span>
          </div>
          <div className="rb-tpoint">
            <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>
              <path d="M8 13h8"/><path d="M8 17h5"/>
            </svg>
            <span>{h.trust[2]}</span>
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section className="rb-section rb-how rb-reveal" id="how">
        <div className="rb-container">
          <div className="rb-shead">
            <span className="rb-tag">{h.howTag}</span>
            <h2>{h.howH2a} <span className="accent">{h.howH2b}</span></h2>
          </div>
          <div className="rb-steps">
            {h.steps.map((step, i) => (
              <button
                key={i}
                type="button"
                className={`rb-step${openStep === i ? " open" : ""}`}
                onClick={() => setOpenStep(openStep === i ? null : i)}
                aria-expanded={openStep === i}
              >
                <span className="rb-step-face">
                  <span className="rb-step-icon"><StepIcon name={STEP_ICONS[i]} /></span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  <span className="rb-step-more">{h.learnMore} <span aria-hidden="true">+</span></span>
                </span>
                <span className="rb-step-panel">
                  <span className="rb-step-detail">{step.detail}</span>
                  <span className="rb-step-close" aria-hidden="true">{h.close} &times;</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PROPERTIES */}
      <section className="rb-section rb-reveal" id="properties">
        <div className="rb-container">
          <div className="rb-shead">
            <span className="rb-tag">{h.propsTag}</span>
            <h2>{h.propsH2a} <span className="accent">{h.propsH2b}</span></h2>
            <p>{h.propsSub}</p>
          </div>

          <div className="rb-pills">
            {CITY_FILTERS.map(c => (
              <button
                key={c || "all"}
                className={`rb-pill${activeCity === c ? " active" : ""}`}
                onClick={() => setActiveCity(c)}
              >
                {c ? (t.cities[c] || c) : t.cities.all}
              </button>
            ))}
          </div>

          <div className="rb-grid">
            {displayBuildings.length === 0 ? (
              <p style={{ color: "var(--text-mute)", gridColumn: "1 / -1", textAlign: "center", padding: "60px 0" }}>
                {h.loading}
              </p>
            ) : (
              displayBuildings.map(b => {
                const imgSrc = getBuildingPhoto(b) || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&h=800&fit=crop&q=80';
                const cityName = t.cities[b.city] || b.city;
                const locDisplay = b.neighbourhood ? `${b.neighbourhood} · ${cityName}` : `${cityName}, ${b.region}`;
                return (
                  <a key={b.id} href={lp(`/buildings/${b.slug}`)} className="rb-pcard" target="_blank" rel="noopener noreferrer">
                    <div className="rb-pimg">
                      {b.tag && <div className="rb-ptag">{tagLabel(t, b.tag)}</div>}
                      <img
                        src={imgSrc}
                        alt={b.name}
                        onError={(e) => { e.currentTarget.src = CITY_PHOTO_MAP[b.city] || "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&h=800&fit=crop&q=80"; }}
                      />
                    </div>
                    <div className="rb-pbody">
                      <div className="rb-ploc">{locDisplay}</div>
                      <h3>{b.publicName || b.name}</h3>
                      <div className="rb-pspecs">
                        {b.bedrooms && b.bedrooms.length > 0 && <span>{bedsLong(t, b.bedrooms)}</span>}
                        {b.isFurnished && <span>{t.units.furnished}</span>}
                      </div>
                      <div className="rb-pfoot">
                        <div className="rb-pprice">
                          {b.startingPrice > 0 ? <>{t.units.from} {money(lang, b.startingPrice)}<small>{t.units.perMonth}</small></> : <>{t.units.contactForPricing}</>}
                        </div>
                        <div className="rb-parrow">→</div>
                      </div>
                    </div>
                  </a>
                );
              })
            )}
          </div>

          {buildings.length > 6 && (
            <div className="rb-view-all">
              <a href={lp("/search")} className="rb-btn-out">{h.viewAll(num(lang, buildings.length))}</a>
            </div>
          )}
        </div>
      </section>

      {/* CITIES */}
      <section className="rb-section rb-cities rb-reveal" id="cities">
        <div className="rb-container">
          <div className="rb-shead center">
            <span className="rb-tag">{h.citiesTag}</span>
            <h2>{h.citiesH2a} <span className="accent">{h.citiesH2b}</span></h2>
            <p>{h.citiesSub}</p>
          </div>
          <div className="rb-cgrid">
            {/* Reads the display labels rather than the data values, so a card
                cannot say "London" while every other surface says "London, ON".
                Replaces a hardcoded Montreal special case. */}
            {CITY_PAGES.map(c => (
              <a key={c.slug} href={lp(`/apartments/${c.slug}`)} className="rb-city">
                <img src={CITY_PHOTO_MAP[c.city] || CITY_PHOTO_MAP["Montreal"]} alt={t.cities[c.city] || c.display} />
                <div className="rb-ccontent">
                  <h3>{t.cities[c.city] || c.display}</h3>
                  <p>{h.apartments(cityCounts[c.city] || 0)}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* LANDLORD CTA */}
      <section className="rb-section rb-landlord rb-reveal" id="landlords">
        <div className="rb-container">
          <div className="rb-linner">
            <div className="rb-lcontent">
              <span className="rb-tag" style={{ background: "rgba(201,168,76,0.15)", color: "var(--gold-bright)" }}>{h.ownersTag}</span>
              <h2>{h.ownersH2a}<br/>{h.ownersH2b} <span className="accent">{h.ownersH2c}</span></h2>
              <p>{h.ownersP}</p>
              <a href={lp("/landlords")} className="rb-btn-pri">{h.ownersCta}</a>
            </div>
            <div className="rb-lstats">
              <div className="rb-lcard">
                <div className="num">{h.statUnitsNum}</div>
                <div className="label">{h.statUnits}</div>
              </div>
              <div className="rb-lcard">
                <div className="num">{h.statDaysNum}</div>
                <div className="label">{h.statDays}</div>
              </div>
              <div className="rb-lcard">
                <div className="num">{h.statFeesNum}</div>
                <div className="label">{h.statFees}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <SiteFooter />

      <FindAPlaceModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
