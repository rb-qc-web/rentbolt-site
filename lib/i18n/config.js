// The languages the public site is served in.
//
// English lives at the bare addresses it has always had (/search). Every other
// language is prefixed (/fr/search, /es/search). middleware.js maps the bare
// addresses onto the internal /en/... routes, so adding a language never moves
// an English URL that Google has already indexed.
//
// To add a language: add it here, add lib/i18n/<code>.js, and register that
// file in lib/i18n/index.js. Right-to-left languages need layout work as well.

export const DEFAULT_LOCALE = "en";
export const LOCALES = ["en", "fr", "es"];

export const LOCALE_NAMES = { en: "English", fr: "Français", es: "Español" };
// Shown in the switcher, where space is tight.
export const LOCALE_SHORT = { en: "EN", fr: "FR", es: "ES" };
// For <html lang>, hreflang and Open Graph.
export const LOCALE_TAGS = { en: "en-CA", fr: "fr-CA", es: "es" };
export const LOCALE_OG = { en: "en_CA", fr: "fr_CA", es: "es_ES" };

export function isLocale(value) {
  return LOCALES.includes(value);
}

/**
 * Turn an internal path into the address for a language.
 *   localePath("fr", "/search")  -> "/fr/search"
 *   localePath("en", "/search")  -> "/search"
 *   localePath("fr", "/")        -> "/fr"
 * Leaves anything that is not a site path alone (mailto:, tel:, https://, #).
 */
export function localePath(lang, path = "/") {
  if (typeof path !== "string" || !path.startsWith("/")) return path;
  if (!lang || lang === DEFAULT_LOCALE) return path;
  if (path === "/") return `/${lang}`;
  return `/${lang}${path}`;
}

/** The same page in another language. `pathname` is what the browser shows. */
export function switchLocalePath(pathname, target) {
  return localePath(target, stripLocale(pathname));
}

/** "/fr/search" -> "/search", "/fr" -> "/", "/search" -> "/search". */
export function stripLocale(pathname = "/") {
  const parts = pathname.split("/");
  // "/en/..." too: English pages are served at bare addresses, but a page
  // built ahead of time sees the internal path the middleware rewrote to
  // ("/en/find-a-place"), and keeping that "en" made the switch link to
  // "/fr/en/find-a-place" — a 404.
  if (parts[1] && isLocale(parts[1])) {
    const rest = "/" + parts.slice(2).join("/");
    return rest === "/" ? "/" : rest.replace(/\/$/, "");
  }
  return pathname || "/";
}
