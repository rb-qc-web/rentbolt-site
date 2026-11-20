import { LOCALE_TAGS, DEFAULT_LOCALE } from "./config";

// Numbers, prices and bedroom labels, per language. Kept in one place so a
// card on the homepage and the same building on the search page cannot format
// its rent two different ways.

/** 1525 -> "1,525" (en), "1 525" (fr), "1.525"/"1,525" (es, per ICU). */
export function num(lang, n) {
  return Number(n).toLocaleString(LOCALE_TAGS[lang] || LOCALE_TAGS[DEFAULT_LOCALE]);
}

/** 1525 -> "$1,525" (en, es) or "1 525 $" (fr — the sign follows in Quebec). */
export function money(lang, n) {
  return lang === "fr" ? `${num(lang, n)} $` : `$${num(lang, n)}`;
}

/** [0, 1, 2] -> "Studio · 1 Bed · 2 Bed", in the language of `t`. */
export function bedsLong(t, beds) {
  if (!beds || beds.length === 0) return "";
  return beds.map((b) => (b === 0 ? t.units.studio : t.units.bedLong(b))).join(" · ");
}

/** [0, 1, 2] -> "Studios · 1 Bedroom · 2 Bedrooms" — the listing page's form. */
export function bedsFull(t, beds) {
  if (!beds || beds.length === 0) return "";
  return beds.map((b) => (b === 0 ? t.units.studios : t.units.bedFull(b))).join(" · ");
}

/** [0, 1, 2] -> "Studio · 1BR · 2BR". */
export function bedsShort(t, beds) {
  if (!beds || beds.length === 0) return "";
  return beds.map((b) => (b === 0 ? t.units.studio : t.units.bedShort(b))).join(" · ");
}

/** The badge monday.js derives ("Available now", "Special offer", "Featured"). */
export function tagLabel(t, tag) {
  return (tag && t.tags[tag]) || tag;
}

/**
 * A unit type as the pricing feed or a board words it ("Studio", "2 Bed",
 * "1 Bedroom", "4+ Bed") in the language of `t`. Anything that does not look
 * like a bedroom count is returned as written.
 */
export function unitTypeText(t, type) {
  const s = String(type ?? "").trim();
  if (/studio|bachelor/i.test(s)) return t.units.studio;
  const m = s.match(/^(\d)(\+)?\s*(bed|bedroom|bedrooms|br)\b/i);
  if (!m) return s;
  const n = Number(m[1]);
  return m[2] ? t.units.bedLong(n).replace(String(n), `${n}+`) : t.units.bedLong(n);
}

/**
 * Server and network errors arrive as English sentences. Known ones are shown
 * in the visitor's language; an unknown one is shown as it came, which is
 * still better than hiding the reason a form failed.
 */
export function errorText(t, message) {
  return (message && t.errors[message]) || message || t.errors.generic;
}
