// Public building names: "The Maple", "The Heron", "The Opal"…
//
// Listings used to be named after their street ("Rue Rachel Est Apartments"),
// which, with an approximate map pin, was enough for a competitor to walk the
// street and find the building. Each building now gets a short name of its
// own instead, unique within its city, and the location shown is only the
// neighbourhood and city.
//
// A name, once given, is stored in Redis and never changes, so links,
// conversations with renters and anything Google has indexed stay valid.
// The admin pages keep showing the real Monday name next to it.

export const NAMES_KEY = "rentbolt:pubnames:v1";

// One word each, nature themed, chosen to read well in English and French.
// Unique within a city; if a city ever outgrows the list, "II", "III" follow.
export const WORDS = [
  // trees and shrubs
  "Maple", "Birch", "Linden", "Cedar", "Willow", "Aspen", "Alder", "Juniper", "Hazel", "Elm",
  "Oak", "Beech", "Spruce", "Hemlock", "Larch", "Poplar", "Sycamore", "Magnolia", "Cypress",
  "Laurel", "Rowan", "Hawthorn", "Holly", "Myrtle", "Olive", "Chestnut", "Walnut", "Hickory", "Tamarack",
  "Sequoia", "Redwood", "Cherry", "Plum", "Almond", "Acacia", "Baobab", "Cedarwood", "Dogwood", "Elder",
  "Fir", "Ginkgo", "Ironwood", "Jacaranda", "Katsura", "Mulberry", "Pine", "Sumac", "Sassafras",
  "Tupelo", "Yew", "Boxwood", "Buckeye", "Catalpa", "Hornbeam", "Persimmon", "Quince", "Sorrel", "Wisteria",
  // birds
  "Heron", "Wren", "Robin", "Finch", "Sparrow", "Swallow", "Kestrel", "Falcon", "Osprey", "Kingfisher",
  "Lark", "Oriole", "Cardinal", "Bluejay", "Warbler", "Plover", "Egret", "Crane", "Swift", "Merlin",
  "Pelican", "Puffin", "Tern", "Loon", "Grebe", "Thrush", "Starling", "Waxwing", "Tanager", "Vireo",
  "Phoebe", "Junco", "Siskin", "Nuthatch", "Kinglet", "Bunting", "Grosbeak", "Harrier", "Peregrine", "Sandpiper",
  // stones and minerals
  "Opal", "Onyx", "Jade", "Quartz", "Garnet", "Amber", "Agate", "Jasper", "Topaz", "Beryl",
  "Coral", "Pearl", "Granite", "Marble", "Slate", "Basalt", "Cobalt", "Copper", "Silver", "Flint",
  "Obsidian", "Mica", "Feldspar", "Pyrite", "Zircon", "Sapphire", "Emerald", "Ruby", "Citrine", "Peridot",
  "Spinel", "Turquoise", "Lapis", "Malachite", "Moonstone", "Sunstone", "Tourmaline", "Iolite", "Carnelian", "Alabaster",
  // flowers and plants
  "Iris", "Lilac", "Clover", "Fern", "Ivy", "Sage", "Thyme", "Basil", "Mint", "Lavender",
  "Jasmine", "Peony", "Poppy", "Tulip", "Violet", "Aster", "Dahlia", "Daisy", "Lotus", "Orchid",
  "Primrose", "Marigold", "Camellia", "Azalea", "Begonia", "Bluebell", "Freesia", "Gardenia", "Heather", "Hyacinth",
  "Lupin", "Verbena", "Yarrow", "Zinnia", "Anemone", "Calla", "Clematis", "Cosmos", "Foxglove", "Hibiscus",
  "Hydrangea", "Larkspur", "Lily", "Mimosa", "Nigella", "Phlox", "Protea", "Rosemary", "Saffron", "Trillium",
  // water and land
  "Harbour", "Brook", "Rapids", "Lagoon", "Delta", "Estuary", "Fjord", "Glacier", "Meadow", "Prairie",
  "Summit", "Ridge", "Canyon", "Mesa", "Dune", "Grove", "Orchard", "Glen", "Vale", "Cove",
  "Bay", "Inlet", "Isle", "Shore", "Tide", "Cascade", "Spring", "Falls", "Lake",
  "Tundra", "Taiga", "Highland", "Bluff", "Butte", "Knoll", "Heath",   // sky
  "Aurora", "Zenith", "Horizon", "Solstice", "Equinox", "Comet", "Nova", "Orion", "Vega", "Lyra",
  "Polaris", "Sirius", "Altair", "Rigel", "Capella", "Atlas", "Halo", "Eclipse", "Meridian", "Celeste",
  "Andromeda", "Arcturus", "Antares", "Aldebaran", "Spica", "Castor", "Pollux", "Regulus", "Deneb", "Electra",
  "Maia", "Titan", "Callisto", "Europa", "Ganymede", "Triton", "Oberon", "Ariel", "Miranda", "Selene",
  // weather and seasons
  "Breeze", "Zephyr", "Mistral", "Frost", "Ember", "Dawn", "Dusk", "Twilight", "Daybreak", "Sunrise",
  "Sundown", "Snowfall", "Harvest", "Autumn", "Winter", "Summer", "Springtide",
  // more trees and woods
  "Bayberry", "Blackthorn", "Buttonwood", "Cottonwood", "Hackberry", "Juneberry", "Leatherwood", "Mahogany", "Rosewood", "Sandalwood",
  "Teak", "Ebony", "Balsam", "Pinewood", "Elmwood", "Oakmont", "Ashgrove", "Willowbrook", "Birchwood", "Maplewood",
];

const hash = (s) => {
  let h = 2166136261;
  for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
};
const byId = (a, b) => {
  const x = String(a.id), y = String(b.id);
  return x.length - y.length || (x < y ? -1 : x > y ? 1 : 0);
};
const ROMAN = ["", " II", " III", " IV", " V"];

/**
 * Give every building without a stored name a new one. `stored` is the map
 * { id: name } from Redis; returns { names, changed }. Existing names are
 * never touched. New ones are unique within the building's city, picked from
 * a spot in the list that depends on the building's ID.
 */
export function assignNames(buildings, stored = {}) {
  const names = { ...stored };
  let changed = false;
  const usedByCity = new Map();
  const used = (city) => {
    if (!usedByCity.has(city)) usedByCity.set(city, new Set());
    return usedByCity.get(city);
  };
  for (const b of buildings) if (names[b.id]) used(b.city).add(names[b.id]);

  for (const b of [...buildings].sort(byId)) {
    if (names[b.id] || !b.id) continue;
    const taken = used(b.city);
    const start = hash(b.id) % WORDS.length;
    let pick = null;
    for (let round = 0; round < ROMAN.length && !pick; round++) {
      for (let i = 0; i < WORDS.length; i++) {
        const candidate = `The ${WORDS[(start + i) % WORDS.length]}${ROMAN[round]}`;
        if (!taken.has(candidate)) { pick = candidate; break; }
      }
    }
    if (!pick) continue;
    names[b.id] = pick;
    taken.add(pick);
    changed = true;
  }
  return { names, changed };
}
