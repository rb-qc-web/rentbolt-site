import { ONTARIO_KNOW as ONTARIO_EN } from "@/lib/cityContent";
import { CITIES as FR, ONTARIO_KNOW as ONTARIO_FR } from "./cities.fr";
import { CITIES as ES, ONTARIO_KNOW as ONTARIO_ES } from "./cities.es";
import { getDict } from "./index";

const COPY = { fr: FR, es: ES };
const ONTARIO = { en: ONTARIO_EN, fr: ONTARIO_FR, es: ONTARIO_ES };

/**
 * A city page in one language.
 *
 * Structure (slug, city, region) always comes from lib/cityContent.js; the
 * words come from the language file when it has them and fall back to English
 * field by field, so a city added in English shows up on /fr straight away
 * rather than 404ing until someone writes its French.
 */
export function localizeCityPage(page, lang) {
  if (!page) return null;
  const t = getDict(lang);
  const over = COPY[lang]?.[page.slug] || {};
  return {
    ...page,
    ...over,
    display: t.cities[page.city] || page.display,
    // null means "use the shared provincial blocks", in every language
    knowBlocks: over.knowBlocks ?? page.knowBlocks,
  };
}

export function localizedKnowBlocks(page, lang) {
  return page.knowBlocks || ONTARIO[lang] || ONTARIO_EN;
}
