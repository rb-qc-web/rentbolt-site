import { meta } from "@/lib/brand";
import { LOCALES, LOCALE_TAGS, DEFAULT_LOCALE, localePath } from "./config";

// Canonical + hreflang for one page.
//
// Each language version is its own canonical page and names the others as
// alternates. Without this, Google sees three near-identical pages competing
// with each other and picks one — usually not the one the searcher can read.
// x-default is what it serves to someone whose language we do not have.

const abs = (lang, path) => {
  const p = localePath(lang, path);
  return p === "/" ? meta.url : `${meta.url}${p}`;
};

/** `path` is the language-neutral path: "/", "/search", "/buildings/foo". */
export function alternatesFor(lang, path) {
  const languages = {};
  for (const l of LOCALES) languages[LOCALE_TAGS[l]] = abs(l, path);
  languages["x-default"] = abs(DEFAULT_LOCALE, path);
  return { canonical: abs(lang, path), languages };
}

export function absoluteUrl(lang, path) {
  return abs(lang, path);
}
