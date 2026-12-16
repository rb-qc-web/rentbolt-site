"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import SavedNavLink from "@/app/components/SavedNavLink";
import { meta } from "@/lib/brand";
import { useLang, useT, useLocalePath } from "@/lib/i18n/LangContext";
import { LOCALES, LOCALE_NAMES, LOCALE_SHORT, LOCALE_TAGS, switchLocalePath } from "@/lib/i18n/config";

// THE header and footer. Every page uses these.
//
// There were nine hand-written headers and five footers before this, and they
// had drifted into seven different navs across eight pages: one said
// "Properties" where another said "Search", the wordmark was RENTBOLT on some
// pages and RentBolt on others, and the CTA was "Find a Place" or "Start
// Search" depending where you landed. Clicking between pages felt like moving
// between different websites.
//
// The homepage variant is transparent so the navy hero shows through; that is
// the only intended difference.

// The RentBolt mark: a two-tone bolt, traced from the brand logo file. Drawn
// as shapes (not an image) so it stays sharp at every size.
function Bolt() {
  return (
    <svg viewBox="308 202 279 394" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <polygon points="488,202 308,432 431,432 463,361" fill="#F9CB2E" />
      <polygon points="587,359 464,357 431,433 391,596" fill="#E9A520" />
    </svg>
  );
}

// "RENTBOLT" in the brand lettering. The letters are a transparent cut-out
// painted with the current text colour, so the same wordmark reads white over
// the hero photo and blue once the header turns white on scroll.
function Wordmark() {
  return <span className="rb-wordmark" role="img" aria-label="RentBolt" />;
}

/** One nav, in one order, everywhere. Labels come from the dictionary. */
const NAV = [
  { href: "/search",     key: "properties" },
  { href: "/#how",       key: "how" },
  { href: "/landlords",  key: "partners" },
  { href: "/contact",    key: "contact" },
];

/**
 * The language switch. Plain links to the same page in each language, so it
 * works without JavaScript and Google can follow it. The query string is kept
 * (filters on the search page survive a language change); it is read on click
 * rather than during render, because the server cannot see it and rendering it
 * would make the server and browser HTML disagree.
 */
function LangSwitch({ className = "rb-lang" }) {
  const lang = useLang();
  const pathname = usePathname() || "/";
  return (
    <div className={className} role="navigation" aria-label="Language">
      {LOCALES.map(l => (
        <a
          key={l}
          href={switchLocalePath(pathname, l)}
          hrefLang={LOCALE_TAGS[l]}
          lang={LOCALE_TAGS[l]}
          title={LOCALE_NAMES[l]}
          aria-current={l === lang ? "true" : undefined}
          className={l === lang ? "active" : undefined}
          onClick={(e) => {
            const extra = window.location.search + window.location.hash;
            if (extra) { e.preventDefault(); window.location.href = switchLocalePath(pathname, l) + extra; }
          }}
        >
          {LOCALE_SHORT[l]}
        </a>
      ))}
    </div>
  );
}

/**
 * @param {"solid"|"hero"|"static"} variant  "hero" starts transparent over the
 *   homepage's navy hero and turns solid on scroll; everything else sits on a
 *   light page and is solid from the start.
 */
export function SiteHeader({ variant = "solid" }) {
  const [scrolled, setScrolled] = useState(variant !== "hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = useT();
  const lp = useLocalePath();

  useEffect(() => {
    if (variant !== "hero") return;           // only the hero variant changes
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [variant]);

  const close = () => setMenuOpen(false);

  return (
    <>
      {/* "static" sits in normal flow rather than fixed, for the search page's
          full-height flex layout where a fixed bar would overlay the filters
          and break the map's height. */}
      <header className={`rb-header${scrolled ? " scrolled" : ""}${variant === "static" ? " rb-header-static" : ""}`}>
        <a href={lp("/")} className="rb-logo"><Bolt /><Wordmark /></a>
        <nav className="rb-nav">
          {NAV.map(n => <a key={n.href} href={lp(n.href)}>{t.nav[n.key]}</a>)}
          <SavedNavLink />
          <LangSwitch />
          <a href={lp("/find-a-place")} className="rb-nav-cta">{t.nav.findAPlace}</a>
        </nav>
        {/* Lived only on the homepage and the landlords page before, so every
            other page was unusable on a phone once the nav collapsed. */}
        <button className="rb-hamburger" onClick={() => setMenuOpen(m => !m)} aria-label={t.nav.menu} aria-expanded={menuOpen}>
          <span className={`rb-ham-icon${menuOpen ? " open" : ""}`}>
            <span /><span /><span />
          </span>
        </button>
      </header>

      {menuOpen && (
        <div className="rb-mobile-drawer">
          {NAV.map(n => <a key={n.href} href={lp(n.href)} onClick={close}>{t.nav[n.key]}</a>)}
          <a href={lp("/saved")} onClick={close}>{t.nav.saved}</a>
          <LangSwitch className="rb-lang rb-lang-drawer" />
          <a href={lp("/find-a-place")} className="rb-mobile-cta" onClick={close}>{t.nav.findAPlace} →</a>
        </div>
      )}
    </>
  );
}

export function SiteFooter() {
  const t = useT();
  const lp = useLocalePath();
  const f = t.footer;
  return (
    <footer className="rb-footer">
      <div className="rb-fgrid">
        <div className="rb-fbrand">
          <a href={lp("/")} className="rb-logo"><Bolt /><Wordmark /></a>
          <p className="rb-fdesc">{f.blurb}</p>
        </div>
        <div className="rb-fcol">
          <h4>{f.renters}</h4>
          <ul>
            <li><a href={lp("/search")}>{f.browse}</a></li>
            <li><a href={lp("/#how")}>{t.nav.how}</a></li>
            <li><a href={lp("/#cities")}>{f.cities}</a></li>
            <li><a href={lp("/find-a-place")}>{t.nav.findAPlace}</a></li>
          </ul>
        </div>
        <div className="rb-fcol">
          <h4>{f.owners}</h4>
          <ul>
            <li><a href={lp("/landlords")}>{f.services}</a></li>
            <li><a href="https://calendly.com/rentwithbolt/discoverycall">{f.discovery}</a></li>
            <li><a href={lp("/landlords#faq")}>{f.why}</a></li>
          </ul>
        </div>
        <div className="rb-fcol">
          <h4>{f.touch}</h4>
          <ul>
            {/* hello@ is the public address. rent@ is kept for lead handling
                and is not advertised here. */}
            <li><a href={`tel:${meta.phone.replace(/[^\d+]/g, "")}`}>{meta.phone}</a></li>
            <li><a href={`mailto:${meta.emailPublic}`}>{meta.emailPublic}</a></li>
            <li><a href={lp("/contact")}>227 Galt #320</a></li>
            <li><a href={lp("/contact")}>Montréal, QC H4G 2P3</a></li>
          </ul>
        </div>
      </div>
      <div className="rb-fbottom">
        <div>© {new Date().getFullYear()} RentBolt · {f.rights}</div>
        <div className="rb-flinks">
          <LangSwitch className="rb-lang rb-lang-footer" />
          <a href={lp("/contact")}>{t.nav.contact}</a>
          <a href={lp("/landlords")}>{f.owners}</a>
          <a href={lp("/privacy")}>{f.privacy}</a>
          <a href={lp("/terms")}>{f.terms}</a>
        </div>
      </div>
    </footer>
  );
}
