import { cache } from "react";
import { getPublicName, approxCoords, streetFromAddress } from "./publicName";
import { assignNames, NAMES_KEY } from "./buildingNames";
import { bedroomsFromUnitTypes } from "./unitTypes";
import { findNeighbourhood } from "./neighbourhoods";
import { isPhotoSubitem, parseGallery, GALLERY_COLUMN_ID } from "./photoConfig";
import { getGalleries } from "./galleryStore";
import { getPricing, bedroomLabel } from "./pricing";
import { applyPublishState } from "./visibility";
import { applyEdits } from "./listingEdits";
import { Redis } from "@upstash/redis";

// Imported by the cron and cache-refresh routes — change it here only.
export const CACHE_KEY = "rentbolt:buildings:v27";
// Longer than the 10-minute cron, so one failed run never leaves the site
// without a current copy.
const CACHE_TTL = 60 * 60; // 1 hour

// Last-known-good snapshot, kept far longer than the working cache. If a board
// fails, we backfill that city from here instead of letting it vanish.
const LAST_GOOD_KEY = "rentbolt:buildings:lastgood:v27";
const LAST_GOOD_TTL = 60 * 60 * 24 * 14; // 14 days

function getRedis() {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) return null;
  return new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
  });
}

const MONDAY_API_URL = "https://api.monday.com/v2";

// 7 LISTINGS DATABASE BOARDS
export const BOARDS = {
  montreal: { id: 3743206409, name: "Listings Database", city: "Montreal", region: "Quebec",
    locationColId: "location" },
  ottawa: { id: 4955235841, name: "Listings Database - Ottawa", city: "Ottawa", region: "Ontario",
    locationColId: "location" },
  toronto: { id: 18402583974, name: "Listings Database - Toronto", city: "Toronto", region: "Ontario",
    locationColId: "location_mm3yrv60" },
  london: { id: 18401824343, name: "Listings Database - London", city: "London", region: "Ontario",
    locationColId: "location_mm5eg13x" },
  kwcg: { id: 5892819868, name: "Listings Database - K-W-C-G", city: "Kitchener-Waterloo", region: "Ontario",
    locationColId: "location_mm3yr7wf" },
  // Both were duplicated from the Toronto board, so they carry Toronto's column
  // ids verbatim — verified against the live boards, not assumed. If either is
  // ever rebuilt from scratch rather than duplicated, these ids will change.
  mississauga: { id: 18431630361, name: "Listings Database - Missisauga / Brampton", city: "Mississauga", region: "Ontario",
    locationColId: "location_mm3yrv60" },
  ajax: { id: 18430413833, name: "Listings Database - Ajax / Oshawa", city: "Ajax", region: "Ontario",
    locationColId: "location_mm3yrv60" },
};

// Per-city extra dropdown columns (Amenities/Appliances/Inclusions)
// Column IDs differ per board since each was created independently in Monday
const COL_EXTRA = {
  // Montreal's inclusions used to be five separate Yes/No columns (heating,
  // hot water, electricity, internet, parking). Those were consolidated into
  // one multi-select dropdown and the originals DELETED from the board, which
  // is why every inclusion silently read as false until this was added.
  Montreal: {
    inclusions2: "dropdown_mm7fpzps",
    amenities2:  "dropdown_mkvpebxp",
    appliances:  "dropdown_mkvpddyr",
  },
  Toronto: {
    amenities2:  "dropdown_mm3ys2c5",
    appliances:  "dropdown_mm3y27xp",
    inclusions2: "dropdown_mm18ck2t",
  },
  // Toronto duplicates — same ids by inheritance, confirmed on each board.
  Mississauga: {
    amenities2:  "dropdown_mm3ys2c5",
    appliances:  "dropdown_mm3y27xp",
    inclusions2: "dropdown_mm18ck2t",
  },
  Ajax: {
    amenities2:  "dropdown_mm3ys2c5",
    appliances:  "dropdown_mm3y27xp",
    inclusions2: "dropdown_mm18ck2t",
  },
  "Kitchener-Waterloo": {
    amenities2:  "dropdown_mm4mrab5",
    inclusions2: "dropdown_mm4mm0je",
    appliances:  "dropdown_mm4md9nc",
  },
  London: {
    amenities2:  "dropdown_mm4njvvj",
    inclusions2: "dropdown_mm4nyek8",
    appliances:  "dropdown_mm4nf0fh",
  },
  Ottawa: {
    amenities2:  "dropdown_mm4kxbap",
    inclusions2: "dropdown_mm4k3nr2",
    appliances:  "dropdown_mm4vgde6",
  },
};

const COL = {
  pictures: "text_mkxvrp7p", vacancies: "text",
  // "apartment_entry" is deliberately NOT fetched. It holds lockbox codes,
  // intercom codes and tenants' personal phone numbers and emails, and it used
  // to be the last fallback for the public description — one empty "Building
  // Information" field away from publishing a building's entry code. Not
  // requesting it at all is the only version of this that cannot regress.
  //
  // "long_text1" (Building Information) is gone for a milder reason: it is
  // internal shorthand ("PARKING: TO BE CONFIRMED"), not copy for a renter.
  location: "location", promo: "text3",
  // "long_text86" (App Process & Criteria) is deliberately NOT fetched. It
  // holds landlord payment addresses, internal application links and staff
  // instructions — "Do not provide applicants with specific reasons... Do not
  // provide additional explanations" — and it was being serialised into every
  // listing page, invisible on screen but readable in view-source.
  numVacant: "numeric", numTotal: "numbers",
  status: "status2", website: "text_mkt2c8", furnished: "dropdown_mkvpjqc3",
  area: "dropdown_mkvqrg13", unitsAvail: "dropdown_mkvpnqth", appliances: "dropdown_mkvpddyr",
  heating: "dropdown_mkvp7ydk", electricity: "dropdown_mkvp4zv7", hotwater: "dropdown_mkvp1m8y",
  internet: "dropdown_mkvp5qrn", parking: "dropdown_mkvp2xa8", amenities: "dropdown_mkvpebxp",
  pets: "dropdown_mkvpaxpe",
  pStudioMin: "numeric_mkvpj4tc", pStudioMax: "numeric_mkvpdy1g",
  p1bMin: "numeric_mkvpxb52", p1bMax: "numeric_mkvpf4d4",
  p2bMin: "numeric_mkvp1k9p", p2bMax: "numeric_mkvpx6qm",
  p3bMin: "numeric_mkvpd4ne", p3bMax: "numeric_mkvpftms",
  p4bMin: "numeric_mkvpdq4k", p4bMax: "numeric_mkvp4aey",
};

const COLUMN_IDS_TO_FETCH = Object.values(COL);

// The team types "-" into a dropdown to mean "none", and monday stores it as a
// real selectable label. Without this it reaches the site as a genuine amenity
// and renders as a pill containing a dash. Applies to every board.
const PLACEHOLDERS = /^(-+|—|n\/?a|none|null|tbd|to be confirmed|\.)$/i;

function isRealValue(v) {
  const s = String(v ?? "").trim();
  return s.length > 0 && !PLACEHOLDERS.test(s);
}

// Only the subitem columns parseBuilding actually reads. Previously the query
// pulled EVERY subitem column for EVERY item, which made the largest board
// (Montreal) expensive enough to trip Monday's query-complexity budget.
const SUBITEM_COLUMN_IDS = [
  "long_text5",      // description + RB Website gallery JSON
  "link",            // Photos subitem Drive link
  "link_mkx19xr3",   // alternate link column (KWC / London boards)
  "link_mkx147fa",   // alternate link column
  "numeric",         // unit price
];

async function mondayQuery(query, variables = {}) {
  const apiKey = process.env.MONDAY_API_KEY;
  if (!apiKey) return null;
  const res = await fetch(MONDAY_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: apiKey },
    body: JSON.stringify({ query, variables }),
    // Do NOT use Next.js data cache here. We cache in Redis ourselves, and a
    // second hidden cache layer survives /api/cache-refresh — which caused the
    // site to keep serving deleted/edited listings long after Monday changed.
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Monday API error: ${res.status}`);
  const json = await res.json();
  if (json.errors) throw new Error(`Monday API: ${JSON.stringify(json.errors)}`);
  return json.data;
}

// Monday rate/complexity errors are transient. Retry with backoff so one
// unlucky moment doesn't drop an entire city off the site.
async function mondayQueryWithRetry(query, variables = {}, attempts = 3) {
  let lastErr;
  for (let i = 0; i < attempts; i++) {
    try {
      return await mondayQuery(query, variables);
    } catch (err) {
      lastErr = err;
      const isLast = i === attempts - 1;
      if (isLast) break;
      const waitMs = 1000 * Math.pow(2, i); // 1s, 2s
      console.warn(`[Monday] attempt ${i + 1}/${attempts} failed (${err.message}) — retrying in ${waitMs}ms`);
      await new Promise(r => setTimeout(r, waitMs));
    }
  }
  throw lastErr;
}

function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/**
 * Bedroom counts inferred from unit type names ("2 Bed + Den", "Studio").
 * The unitsAvail dropdown only exists on the Montreal board, so relying on it
 * alone left every other board with no bedroom data — which silently emptied
 * the bed filters and made every card read "Mixed unit types".
 *
 * The parsing lives in lib/unitTypes.js because the search page needs the same
 * rules to price a filtered bedroom type.
 */

function parseBuilding(item, board) {
  const cols = {};
  const raw = {};
  for (const col of item.column_values) {
    cols[col.id] = col.text || "";
    raw[col.id] = col.value || "";
  }

  const statusText = cols[COL.status] || "";
  const isActive = statusText === "Lease-Up" || statusText === "Stabilization";
  if (!isActive) return null;

  // Use the board's location column ID (may differ between boards)
  const locColId = board.locationColId || COL.location;
  let lat = 0, lng = 0;
  let address = cols[locColId] || "";
  const locRaw = raw[locColId];
  if (locRaw) {
    try {
      const loc = JSON.parse(locRaw);
      lat = parseFloat(loc.lat) || 0;
      lng = parseFloat(loc.lng) || 0;
      if (loc.address) address = loc.address;
    } catch (e) {}
  }

  const unitsAvailStr = cols[COL.unitsAvail] || "";
  const bedrooms = [];
  if (unitsAvailStr.includes("Studio")) bedrooms.push(0);
  if (unitsAvailStr.match(/\b1\b/)) bedrooms.push(1);
  if (unitsAvailStr.match(/\b2\b/)) bedrooms.push(2);
  if (unitsAvailStr.match(/\b3\b/)) bedrooms.push(3);
  if (unitsAvailStr.includes("4+")) bedrooms.push(4);

  const allMinPrices = [
    parseInt(cols[COL.pStudioMin], 10),
    parseInt(cols[COL.p1bMin], 10),
    parseInt(cols[COL.p2bMin], 10),
    parseInt(cols[COL.p3bMin], 10),
    parseInt(cols[COL.p4bMin], 10),
  ].filter(p => p > 0);
  const startingPrice = allMinPrices.length > 0 ? Math.min(...allMinPrices) : 0;

  const amenStr = cols[COL.amenities] || "";
  const amenities = amenStr.split(",").map(s => s.trim()).filter(isRealValue);
  const area = cols[COL.area] || "";

  // The promo field is free text used for internal agent notes, so we require a
  // POSITIVE signal of an actual offer rather than "has some text in it".
  //
  // The old rule was `has text && !includes("no promo")`, which failed both ways:
  //   · Vittorio opens "12-month leases are accepted, but no promotions are
  //     applicable. 1 MONTH FREE ON 14 MONTHS LEASE..." — a real offer that the
  //     substring check suppressed.
  //   · "Reassess in spring" has text, matches no exclusion, and got tagged as
  //     an offer that doesn't exist.
  const promoRaw = (cols[COL.promo] || "").trim();
  const promoLower = promoRaw.toLowerCase();
  const OFFER_SIGNALS = [
    /\b\d+\s*(?:st|nd|rd|th)?\s*month(?:s)?\s+free\b/,
    /\bfree\s+month/,
    /\bmonths?\s+free\b/,
    /\bhalf\s+a?\s*month\s+free\b/,
    /\bgift\s*card\b/,
    /\bmove[- ]?in\s+(?:bonus|gift|credit|offer)\b/,
    /\bfree\s+parking\b/,
    /\b\d+\s*%\s*off\b/,
    /\bincentive\b/,
    /\bcredit\b.*\bmonth\b/,
    /\$\d[\d,]*\s*(?:gift|credit|bonus|off|back)/,
  ];
  const hasPromo = OFFER_SIGNALS.some(re => re.test(promoLower));

  // A concrete offer is a stronger hook than availability, so it wins the slot.
  let tag = null;
  if (hasPromo) tag = "Special offer";
  else if (statusText === "Lease-Up") tag = "Available now";

  const furnished = cols[COL.furnished] || "";
  const isFurnished = furnished === "Yes" || furnished === "Yes for extra" || furnished === "Some-units only";

  // Photo column may be:
  //  - a JSON array (new gallery format from migration): ["url1","url2",...]
  //  - a plain Drive/CF URL string (legacy single image)
  //  - a comma/newline separated list (old multi-link format)
  const rawPictures = cols[COL.pictures] || "";
  let photoUrl = "";
  let photoGallery = [];

  if (rawPictures.trim().startsWith("[")) {
    try {
      const parsed = JSON.parse(rawPictures);
      if (Array.isArray(parsed)) {
        photoGallery = parsed.filter(u => typeof u === "string" && u.startsWith("http"));
        photoUrl = photoGallery[0] || "";
      }
    } catch {
      // fall through to legacy parsing below
    }
  }

  if (!photoUrl) {
    let single = rawPictures;
    if (single.includes("\n")) single = single.split("\n")[0].trim();
    if (single.includes(",")) single = single.split(",")[0].trim();
    if (single && single.startsWith("http")) {
      photoUrl = single;
      photoGallery = [single];
    }
  }


  // Per-city extra dropdown columns (Amenities/Appliances/Inclusions)
  const extraCols = COL_EXTRA[board.city] || {};
  const parsePills = (id) =>
    id ? (cols[id] || "").split(",").map(s => s.trim()).filter(isRealValue) : [];
  const amenitiesList  = parsePills(extraCols.amenities2);
  const appliancesList = parsePills(extraCols.appliances);
  const inclusionsListRaw = parsePills(extraCols.inclusions2);

  // "No Inclusions" is an explicit answer, not a feature. Keeping it out of the
  // pill list but remembering it was said lets the page tell a renter "nothing
  // included" instead of the far weaker "not specified".
  const saysNoInclusions = inclusionsListRaw.some(v => /^no\s+inclusions?$/i.test(v));
  const inclusionsList = inclusionsListRaw.filter(v => !/^no\s+inclusions?$/i.test(v));

  // Inclusions now arrive as pills ("Heating Included"). Read those first and
  // fall back to the old per-utility columns for any board still using them.
  const inclHas = (re) => inclusionsList.some(v => re.test(v));

  // Parking lost its own column on the Montreal board and now lives as a
  // "Parking Included" pill, so read whichever the board actually has.
  const parkingValue = isRealValue(cols[COL.parking])
    ? cols[COL.parking]
    : (inclHas(/parking/i) ? "Included" : "");

  // Parse subitems → pricing rows + description
  const SKIP_NAMES = ["photos", "description", "agent", "application", "ll reference", "apartment entry", "floor plan", "unit rendering", "rb website"];
  const unitPrices = [];
  let subitemDescription = "";
  let subitemPhotosUrl = "";

  (item.subitems || []).forEach(sub => {
    const subName = sub.name?.trim() || "";
    const subLower = subName.toLowerCase();
    // Extract gallery from "RB Website" subitem (Cloudflare URLs written by migration)
    if (isPhotoSubitem(subName)) {
      const gallery = parseGallery(
        sub.column_values?.find(cv => cv.id === GALLERY_COLUMN_ID)?.text
      );
      if (gallery.length) {
        photoGallery = gallery;
        photoUrl = gallery[0];
      }
      return;
    }
    // Extract description from "Description"/"Descriptions" subitem
    if (subLower === "description" || subLower === "descriptions") {
      const descCol = sub.column_values?.find(cv => cv.id === "long_text5");
      if (descCol?.text) subitemDescription = descCol.text;
      return;
    }
    // Extract photos link from "Photos" subitem
    if (subLower === "photos") {
      const linkCol = sub.column_values?.find(cv => cv.id === "link");
      if (linkCol?.text) subitemPhotosUrl = linkCol.text;
      return;
    }
    // Skip any other non-unit subitems
    if (SKIP_NAMES.some(s => subLower.includes(s))) return;
    // Parse price from numeric column
    const priceCol = sub.column_values?.find(cv => cv.id === "numeric");
    const price = priceCol?.text ? parseInt(priceCol.text, 10) : null;
    if (price || subName) {
      unitPrices.push({ type: subName, price });
    }
  });

  // Merge bedroom counts from the (Montreal-only) dropdown with counts derived
  // from unit type names, so every board gets working bed filters.
  const mergedBedrooms = [...new Set([...bedrooms, ...bedroomsFromUnitTypes(unitPrices)])]
    .sort((a, b) => a - b);

  // Starting price = lowest non-null price across unit types
  const validPrices = unitPrices.filter(u => u.price).map(u => u.price);
  const computedStartingPrice = validPrices.length > 0 ? Math.min(...validPrices) : startingPrice;

  // ---- Public-facing identity ----------------------------------------
  // The landlord's building name and exact civic address must never reach
  // the browser: they are in the JSON payload, the URL slug and the page
  // metadata, so stripping them at render time is not enough.
  const publicName = getPublicName({ address, area, city: board.city, publicNameOverride: "" });
  const approx = approxCoords(lat, lng, item.id);

  // Neighbourhood resolved from the TRUE coordinates, before fuzzing — a
  // building near a borough line would otherwise be filed under the wrong one.
  // Falls back to Monday's area dropdown, which only exists on the Montreal
  // board, so this is the only neighbourhood data the other cities can get.
  const neighbourhood = findNeighbourhood(lat, lng, board.city) || area || "";

  return {
    id: item.id,
    // Slug derived from the PUBLIC name, not the Monday item name, which
    // previously exposed both building name and street number in the URL.
    slug: `${slugify(publicName)}-${item.id}`,
    name: publicName,
    publicName,
    city: board.city,
    region: board.region,
    area,
    neighbourhood,
    // Approximate coordinates only — right block, wrong door.
    lat: approx.lat,
    lng: approx.lng,
    // Street name without the civic number.
    address: publicName,
    price: startingPrice,
    startingPrice,
    beds: mergedBedrooms,
    bedrooms: mergedBedrooms,
    amenities,
    amenitiesList,
    appliancesList,
    inclusionsList,
    photo: photoUrl,
    photoUrl,
    photoGallery,
    isFurnished,
    parking: parkingValue,
    pets: isRealValue(cols[COL.pets]) ? cols[COL.pets] : "",
    heatingIncl:     inclHas(/heat/i)              || cols[COL.heating] === "Yes",
    waterIncl:       inclHas(/water/i)             || cols[COL.hotwater] === "Yes",
    electricityIncl: inclHas(/electric|hydro/i)    || cols[COL.electricity] === "Yes",
    internetIncl:    inclHas(/internet|wi-?fi/i)   || cols[COL.internet] === "Yes" || cols[COL.internet] === "Yes in building",
    noInclusions: saysNoInclusions,
    // Only the Description subitem, or nothing. A listing with no description
    // shows no description rather than falling back to an internal field.
    description: subitemDescription || "",
    unitPrices,
    startingPrice: computedStartingPrice,
    // Anything added here is serialised into the page and readable in
    // view-source, whether or not a component renders it. Seven fields were
    // being shipped that no page read — among them the application criteria
    // above, the per-building vacant-unit count, and the source photo-folder
    // link. If the UI does not use it, it does not belong in the payload.
    statusText,
    tag,
    // Whether monday has a real street for this building. Without one the
    // public name falls back to "<City> Apartments". Shown in the admin
    // checklist; it decides nothing on its own.
    hasLocation: Boolean(streetFromAddress(address)),
    // For the admin only, so a listing can be recognised by the name the team
    // uses in monday. Stripped by fetchBuildings before anything public sees
    // it — it carries the landlord's building name and civic number.
    _admin: { mondayName: item.name || "", boardId: board.id },
  };
}

async function fetchBoardItems(board) {
  // Build column IDs to fetch — include the board's specific location column
  const extraCols = Object.values(COL_EXTRA[board.city] || {});
  const colsToFetch = [...new Set([...COLUMN_IDS_TO_FETCH, board.locationColId, ...extraCols].filter(Boolean))];

  const query = `
    query ($boardId: [ID!]!, $columnIds: [String!]!, $subColumnIds: [String!]!, $cursor: String) {
      boards(ids: $boardId) {
        items_page(limit: 500, cursor: $cursor) {
          cursor
          items {
            id
            name
            column_values(ids: $columnIds) { id text value }
            subitems {
              id name
              column_values(ids: $subColumnIds) { id text value type }
            }
          }
        }
      }
    }
  `;
  const allItems = [];
  let cursor = null;
  let pages = 0;
  do {
    const data = await mondayQueryWithRetry(query, {
      boardId: [String(board.id)],
      columnIds: colsToFetch,
      subColumnIds: SUBITEM_COLUMN_IDS,
      cursor,
    });
    const page = data?.boards?.[0]?.items_page;
    if (!page) break;
    allItems.push(...(page.items || []));
    cursor = page.cursor;
    pages += 1;
  } while (cursor && pages < 5);
  return allItems;
}

export async function fetchBuildingsFromMonday() {
  if (!process.env.MONDAY_API_KEY) {
    console.log("[Monday] No API key — using mock data");
    return getMockBuildings();
  }
  console.log("[Monday] Fetching buildings from 5 boards...");
  const start = Date.now();
  const allBuildings = [];
  const boardFailures = [];

  try {
    const results = await Promise.all(
      Object.values(BOARDS).map(async (board) => {
        try {
          const items = await fetchBoardItems(board);
          const parsed = items.map(item => parseBuilding(item, board)).filter(Boolean);
          console.log(`[Monday] ${board.city}: ${parsed.length} active / ${items.length} total`);
          return parsed;
        } catch (err) {
          // Loud: a failing board silently returned [] before, which made an
          // entire city vanish from the site with no visible error anywhere.
          console.error(`[Monday] BOARD FAILED — ${board.city}: ${err.message}`);
          boardFailures.push({ city: board.city, error: err.message });
          return [];
        }
      })
    );
    results.forEach(arr => allBuildings.push(...arr));
  } catch (err) {
    console.warn("[Monday] Fetch failed:", err.message);
    return getMockBuildings();
  }
  // Galleries uploaded via /admin/photos live in Redis, not Monday. Merge them
  // in here so they win over anything stored on a Monday subitem.
  try {
    const stored = await getGalleries(allBuildings.map(b => b.id));
    let applied = 0;
    for (const b of allBuildings) {
      const g = stored[b.id];
      if (g?.length) {
        b.photoGallery = g;
        b.photo = g[0];
        b.photoUrl = g[0];
        applied++;
      }
    }
    if (applied) console.log(`[Photos] applied ${applied} Redis gallery/galleries`);
  } catch (err) {
    console.warn("[Photos] gallery merge failed:", err.message);
  }

  // Pricing comes from the inventory feed, not Monday subitems, once the feed
  // is configured. Monday's subitem prices are not a fallback: they are the
  // stale source this replaces, and showing an old rent is worse than showing
  // "Contact us for pricing". Until the env vars are set, getPricing() returns
  // null and everything below is skipped, so the site keeps working as-is.
  try {
    const feed = await getPricing();
    if (feed) {
      let priced = 0;
      let cleared = 0;
      let untouched = 0;
      for (const b of allBuildings) {
        // Two different things the feed can say, and they are not the same:
        //
        //   absent      - the feed has never heard of this building. It is
        //                 asserting nothing, so monday's price stands. Without
        //                 this, every market not yet loaded into the inventory
        //                 platform loses the prices it already had.
        //   present     - the feed knows this building. Whatever it says wins,
        //                 including an explicit null, because that means the
        //                 price is genuinely no longer eligible.
        if (!(b.id in feed)) { untouched++; continue; }

        const row = feed[b.id];
        const start = row?.startingPrice ?? null;
        const rows = row?.byBedroom || [];

        b.startingPrice = start || 0;
        b.price = start || 0;
        b.unitPrices = rows.map(r => ({ type: bedroomLabel(r.bedrooms), price: r.startingPrice }));

        if (rows.length) {
          // Feed bedrooms are authoritative where it has them.
          const beds = [...new Set(rows.map(r => r.bedrooms))].sort((x, y) => x - y);
          b.bedrooms = beds;
          b.beds = beds;
          priced++;
        } else {
          // No eligible price right now. The price is cleared, but the
          // building's bedroom mix is a structural fact rather than a stale
          // price, so it is kept from Monday for filtering only — otherwise a
          // building drops out of every bed filter the moment its inventory
          // upload ages out, which hides listings that are genuinely available.
          cleared++;
        }
      }
      console.log(`[Pricing] applied feed: ${priced} priced, ${cleared} cleared to "contact us", ${untouched} not in feed (kept Monday prices)`);
      allBuildings.pricingSource = { priced, cleared, notInFeed: untouched };
    }
  } catch (err) {
    console.warn("[Pricing] merge failed, leaving Monday prices in place:", err.message);
  }

  if (boardFailures.length) {
    console.error(`[Monday] ${boardFailures.length} board(s) FAILED:`, JSON.stringify(boardFailures));
  }
  console.log(`[Monday] Done in ${Date.now() - start}ms. Total: ${allBuildings.length} buildings`);

  // Guard: never overwrite a healthy cache with a partial result. If a board
  // failed, the caller decides — we expose the failures rather than hiding them.
  allBuildings.boardFailures = boardFailures;
  return allBuildings;
}

/**
 * Every building monday knows about, drafts included, each carrying a
 * `published` flag.
 *
 * Diagnostics use this. Public pages must not: use fetchBuildings below, which
 * filters. The split is this way round on purpose — a page that forgets to
 * filter would leak a building we deliberately took down, whereas a diagnostic
 * that forgets to opt in merely shows less. The safe behaviour is the default.
 */
export const fetchAllBuildings = cache(async function fetchAllBuildings() {
  const buildings = await fetchBuildingsRaw();
  await Promise.all([
    applyPublishState(buildings, { lastGoodKey: LAST_GOOD_KEY }),
    // Website edits (photos, description, unit prices) win over monday.
    applyEdits(buildings),
  ]);
  return buildings;
});

/** The public list: everything a visitor is allowed to see. */
export const fetchBuildings = cache(async function fetchBuildings() {
  const all = await fetchAllBuildings();
  const visible = all
    .filter(b => b.published)
    // eslint-disable-next-line no-unused-vars
    .map(({ _admin, ...publicFields }) => publicFields);
  numberDuplicateNames(visible);
  // boardFailures is read by the runbook endpoints and does not survive filter()
  visible.boardFailures = all.boardFailures || [];
  return visible;
});

/**
 * Public names are built from the street only, so two buildings on the same
 * street in the same city share a name ("Sherbourne St Apartments" twice).
 * Number them, "Sherbourne St Apartments 1", "… 2", in Monday-ID order so the
 * numbers stay put as other listings come and go. Only the displayed name
 * changes: slugs, and so every link already shared, stay as they are.
 * Counted among the listings visitors can see, so a hidden one never leaves
 * a gap ("1" and "3" with no "2").
 */
function numberDuplicateNames(list) {
  const groups = new Map();
  for (const b of list) {
    const key = `${b.city}|${b.name}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(b);
  }
  const byId = (a, b) => {
    const x = String(a.id), y = String(b.id);
    return x.length - y.length || (x < y ? -1 : x > y ? 1 : 0);
  };
  for (const group of groups.values()) {
    if (group.length < 2) continue;
    group.sort(byId).forEach((b, i) => {
      const numbered = `${b.name} ${i + 1}`;
      if (b.publicName === b.name) b.publicName = numbered;
      if (b.address === b.name) b.address = numbered;
      b.name = numbered;
    });
  }
}

const parseJson = (v) => (typeof v === "string" ? JSON.parse(v) : v);

/**
 * Pull every board from monday and store the result — the ONLY function that
 * writes the listings cache. Run by the 10-minute cron, and by a page only
 * when there is no saved copy at all.
 *
 * Rules, each learned the hard way:
 *  - A city whose board fails to load keeps its listings from the last
 *    complete pull. A failed board must never empty a city on the site.
 *  - The last complete pull is only replaced by another complete pull.
 *  - If the result is still much smaller than the last complete pull (a
 *    board returned few items without erroring), the old copy is kept.
 */
/**
 * Replace street-based names with each building's own public name
 * ("The Maple"), stored once in Redis and never changed. See buildingNames.js.
 * The street-based name stays available to admin under _admin.streetName.
 * If Redis can't be read, the street names are kept rather than handing out
 * names that might not match the ones already stored.
 */
export async function applyBuildingNames(redis, buildings) {
  let stored;
  try {
    const raw = await redis.get(NAMES_KEY);
    stored = raw ? (typeof raw === "string" ? JSON.parse(raw) : raw) : {};
  } catch (err) {
    console.warn("[Names] Could not read stored names, keeping street names:", err.message);
    return;
  }
  const { names, changed } = assignNames(buildings, stored);
  if (changed) {
    try { await redis.set(NAMES_KEY, JSON.stringify(names)); }
    catch (err) { console.warn("[Names] Could not save new names, keeping street names:", err.message); return; }
  }
  for (const b of buildings) {
    const name = names[b.id];
    if (!name || b.name === name) continue;
    b._admin = { ...(b._admin || {}), streetName: b.name };
    b.name = name;
    b.publicName = name;
    b.address = name;
    b.slug = `${slugify(name)}-${b.id}`;
  }
}

export async function refreshBuildingsCache() {
  const redis = getRedis();
  let buildings = await fetchBuildingsFromMonday();
  const failures = buildings.boardFailures || [];
  if (!redis) { buildings.boardFailures = failures; return { buildings, failures, kept: false }; }

  let lastGood = null;
  try {
    const raw = await redis.get(LAST_GOOD_KEY);
    lastGood = raw ? parseJson(raw) : null;
  } catch (err) {
    console.warn("[Cache] Could not read last-known-good:", err.message);
  }

  if (failures.length && Array.isArray(lastGood) && lastGood.length) {
    const failedCities = new Set(failures.map(f => f.city));
    const backfill = lastGood.filter(b => failedCities.has(b.city));
    if (backfill.length) {
      console.error(`[Cache] ${[...failedCities].join(", ")} failed — kept ${backfill.length} listings from the last complete pull`);
      buildings = buildings.concat(backfill);
    }
  }

  await applyBuildingNames(redis, buildings);

  // Safety valve: never swap a healthy list for a much smaller one.
  const goodCount = Array.isArray(lastGood) ? lastGood.length : 0;
  if (goodCount && buildings.length < goodCount * 0.6) {
    console.error(`[Cache] Refusing to store ${buildings.length} listings (last complete pull had ${goodCount}) — keeping the previous copy`);
    try {
      const prev = await redis.get(CACHE_KEY);
      if (!prev) await redis.set(CACHE_KEY, JSON.stringify(lastGood), { ex: CACHE_TTL });
    } catch { /* the page path falls back to last-known-good anyway */ }
    const kept = Array.isArray(lastGood) ? lastGood : buildings;
    kept.boardFailures = failures;
    return { buildings: kept, failures, kept: true };
  }

  try {
    await redis.set(CACHE_KEY, JSON.stringify(buildings), { ex: CACHE_TTL });
    if (failures.length === 0 && buildings.length > 0) {
      await redis.set(LAST_GOOD_KEY, JSON.stringify(buildings), { ex: LAST_GOOD_TTL });
    }
  } catch (err) {
    console.warn("[Cache] Failed to store in Redis:", err.message);
  }

  buildings.boardFailures = failures;
  return { buildings, failures, kept: false };
}

const fetchBuildingsRaw = cache(async function fetchBuildingsRaw() {
  const redis = getRedis();

  if (redis) {
    try {
      // One round trip for both: the current copy, and the last complete
      // pull to fall back on.
      const [cached, lastGood] = await redis.mget(CACHE_KEY, LAST_GOOD_KEY);
      if (cached) return parseJson(cached);
      // No current copy (the cron is late or failed). Serve the last complete
      // pull rather than having every visitor's page pull all seven boards
      // from monday at once — that stampede is what knocks boards over.
      if (lastGood) {
        console.warn("[Cache] MISS — serving last-known-good; the cron will refresh");
        const data = parseJson(lastGood);
        data.boardFailures = [];
        return data;
      }
    } catch (err) {
      console.warn("[Cache] Redis error, falling back to Monday:", err.message);
    }
  }

  // Nothing saved anywhere: pull from monday once.
  const { buildings } = await refreshBuildingsCache();
  return buildings;
});

export async function fetchBuildingsByCity(city) {
  const buildings = await fetchBuildings();
  return !city || city === "All cities" ? buildings : buildings.filter(b => b.city === city);
}

export async function fetchBuildingBySlug(slug) {
  const buildings = await fetchBuildings();
  // Exact match first; otherwise by the ID at the end of the address, so
  // links made before a building was renamed still find it (the page then
  // redirects to the current address).
  return buildings.find(b => b.slug === slug)
    || buildings.find(b => b.id && String(slug).endsWith(`-${b.id}`))
    || null;
}

export async function fetchCities() {
  return Object.values(BOARDS).map(b => ({ name: b.city, region: b.region }));
}

function getMockBuildings() {
  return [
    { id: "mock-1", slug: "le-750-peel-mock-1", name: "Le 750 Peel",
      city: "Montreal", region: "Quebec", area: "Downtown Montreal",
      lat: 45.5017, lng: -73.5673, address: "750 Rue Peel",
      price: 1850, startingPrice: 1850, beds: [0,1,2], bedrooms: [0,1,2],
      amenities: ["Gym","Rooftop Terrace"],
      photo: "", photoUrl: "", tag: "Featured", statusText: "Lease-Up" },
  ];
}

/**
 * The real Monday name for each listing ID, for the team's copy of an inquiry
 * ("The Maple" means nothing to an agent). Server-side only.
 */
export async function mondayNamesFor(ids) {
  const out = {};
  try {
    const all = await fetchAllBuildings();
    const wanted = new Set(ids.filter(Boolean).map(String));
    for (const b of all) {
      if (wanted.has(String(b.id))) out[b.id] = b._admin?.mondayName || b._admin?.streetName || "";
    }
  } catch { /* the inquiry is still saved without it */ }
  return out;
}
