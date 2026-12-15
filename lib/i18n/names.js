// Listing names in the visitor's language.
//
// Every public name is generated as "<street> Apartments" (lib/publicName.js),
// so on a French page a card read "Rue Sainte-Rose Apartments". The street
// stays as it is; only the word "Apartments" is translated, and moved to the
// front as French and Spanish put it: "Appartements Rue Sainte-Rose".
//
// The English name is kept as `nameEn` and is what leads carry, so the team
// sees the same name whatever language the renter used. Slugs and URLs never
// change.

const PREFIX = { fr: "Appartements", es: "Apartamentos" };

export function localizeName(lang, name) {
  const word = PREFIX[lang];
  if (!word || typeof name !== "string") return name;
  if (name === "Apartments") return word;
  // "Sherbourne St Apartments 2" (a numbered duplicate) -> "Appartements Sherbourne St 2"
  const m = name.match(/^(.+?)\s+Apartments(\s+\d+)?$/);
  return m ? `${word} ${m[1]}${m[2] || ""}` : name;
}

export function localizeBuilding(lang, b) {
  if (!b || !PREFIX[lang]) return b;
  const nameEn = b.publicName || b.name;
  return {
    ...b,
    nameEn,
    name: localizeName(lang, b.name),
    publicName: b.publicName ? localizeName(lang, b.publicName) : b.publicName,
  };
}

export function localizeBuildings(lang, list) {
  if (!Array.isArray(list) || !PREFIX[lang]) return list;
  return list.map(b => localizeBuilding(lang, b));
}
