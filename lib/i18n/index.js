import en from "./en";
import fr from "./fr";
import es from "./es";
import { DEFAULT_LOCALE, isLocale } from "./config";

const RAW = { en, fr, es };

// English is the source of truth. A key missing from another language falls
// back to the English text instead of rendering "undefined" — a half-translated
// page with one English sentence is a small flaw, a page printing "undefined"
// to a renter is a broken one.
function merge(base, over) {
  if (over === undefined || over === null) return base;
  if (typeof base !== "object" || base === null || Array.isArray(base)) return over;
  if (typeof over !== "object" || Array.isArray(over)) return over;
  const out = { ...base };
  for (const k of Object.keys(over)) out[k] = merge(base[k], over[k]);
  return out;
}

const cache = {};

/** The full dictionary for a language. Safe in server and client components. */
export function getDict(lang) {
  const code = isLocale(lang) ? lang : DEFAULT_LOCALE;
  if (!cache[code]) cache[code] = code === DEFAULT_LOCALE ? en : merge(en, RAW[code]);
  return cache[code];
}

export * from "./config";
