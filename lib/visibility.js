import { Redis } from "@upstash/redis";

// Which buildings are published on the public site.
//
// A listing reaches the site only once someone switches it on in the admin.
// Anything new in monday arrives as a draft — the team fills it in, and it
// goes live when it is ready, not the moment a row is created.
//
// The switch lives in Redis rather than in a monday column on purpose. A
// column would have to be created on all seven boards, and monday column ids
// are unique per board — the single most common source of bugs in this
// codebase. It also takes effect immediately instead of waiting for the
// ten-minute cache cycle.
//
// Keyed by monday item id, never by slug: the slug is built from the street
// name, so it changes the moment someone fills in a missing Location — which
// is exactly what happens to a draft before it is published.

const PUBLISHED_KEY = "rentbolt:published:v1";
// v1 kept only listings with a location, a photo AND a price. Most real
// listings have no photo of their own yet (the site shows the city picture),
// so v1 left 15 listings live out of ~300. v2 re-adds every listing with a
// real location on top of whatever is already switched on — it never
// switches anything off.
const SEEDED_KEY = "rentbolt:published:seeded:v2";

// The previous system: a list of hidden slugs. Read once, when the published
// list is first created, so nothing that was taken down comes back.
const OLD_HIDDEN_KEY = "rentbolt:hidden:v1";

function redis() {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) return null;
  return new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
  });
}

/**
 * What a listing has and lacks. Drives both the admin checklist and the
 * fallback below. A description is reported but not required: many good
 * listings have none yet, and none is better than a placeholder.
 */
export function listingChecks(b) {
  return {
    location: Boolean(b.hasLocation),
    photo: Boolean(b.photoGallery?.length || b.photoUrl),
    price: Number(b.startingPrice) > 0,
    units: Boolean(b.beds?.length),
    description: Boolean(b.description?.trim()),
  };
}

/** Good enough to show a renter: a real street, a real photo, a real price. */
export function isComplete(b) {
  const c = listingChecks(b);
  return c.location && c.photo && c.price;
}

/**
 * What the site shows when it cannot read the switches, and what was carried
 * over when the switches were first created: everything with a real street.
 * The empty "<City> Apartments" rows are the ones without.
 */
export function startsLive(b) {
  return Boolean(b.hasLocation);
}

/**
 * Marks every building with `published: true|false`.
 *
 * The first time this runs it creates the published list from what is live
 * today: listings with a real location stay on; ones without, and anything previously
 * hidden become drafts. From then on, only the admin switch decides.
 *
 * If Redis cannot be read, it falls back to that same rule — show listings
 * with a real location only. The failure to avoid is twofold: a Redis blip must not empty
 * the site, and it must not suddenly publish every half-filled draft either.
 */
export async function applyPublishState(buildings) {
  // A city whose monday board fails to load is served from the last-known-good
  // snapshot, which can predate the hasLocation field. Work it out from the
  // public name instead, so those listings are not dropped as "no location".
  for (const b of buildings) {
    if (!("hasLocation" in b)) {
      const generic = new Set(["Apartments", `${b.city} Apartments`, `${b.area} Apartments`]);
      b.hasLocation = Boolean(b.name) && !generic.has(b.name);
    }
  }

  const fallback = () => { for (const b of buildings) b.published = startsLive(b); };
  const r = redis();
  if (!r) { fallback(); return; }

  let ids, seeded;
  try {
    [ids, seeded] = await Promise.all([r.smembers(PUBLISHED_KEY), r.get(SEEDED_KEY)]);
  } catch {
    fallback();
    return;
  }

  // Another request is creating the list right now: use the rule until it is
  // done, rather than reading a half-written list and showing an empty site.
  if (seeded === "seeding") { fallback(); return; }

  if (!seeded) {
    // Only seed from a full, current list. A partial one (a board that failed
    // to load) or one cached before the completeness fields existed would turn
    // good listings into drafts — so wait, and use the rule in the meantime.
    // A board that failed is fine as long as its city was filled in from the
    // snapshot; a city missing outright would come back later as drafts.
    const cities = new Set(buildings.map(b => b.city));
    const usable = (buildings.boardFailures || []).every(f => cities.has(f.city));
    if (!usable) { fallback(); return; }
    try {
      ids = await seed(r, buildings);
    } catch {
      ids = null;
    }
    if (!ids) { fallback(); return; }
  }

  const on = new Set((ids || []).map(String));
  for (const b of buildings) b.published = on.has(String(b.id));
}

async function seed(r, buildings) {
  // Exactly one request does the seeding. The marker expires, so a request
  // that dies halfway does not leave the site stuck on the fallback forever.
  const got = await r.set(SEEDED_KEY, "seeding", { nx: true, ex: 120 });
  if (!got) return null;

  let hidden = new Set();
  try { hidden = new Set(await r.smembers(OLD_HIDDEN_KEY)); } catch { /* none */ }

  const ids = buildings
    .filter(b => startsLive(b) && !hidden.has(b.slug))
    .map(b => String(b.id));

  for (let i = 0; i < ids.length; i += 200) {
    await r.sadd(PUBLISHED_KEY, ...ids.slice(i, i + 200));
  }
  await r.set(SEEDED_KEY, new Date().toISOString());
  console.log(`[Publish] Carried over ${ids.length} of ${buildings.length} listings`);
  // Everything now switched on, including any listing switched on by hand
  // before this ran — not just the ones added here.
  return r.smembers(PUBLISHED_KEY);
}

/** @returns {Promise<{ok: boolean, published?: boolean, error?: string}>} */
export async function setPublished(id, published) {
  const r = redis();
  if (!r) return { ok: false, error: "Redis is not configured" };
  if (!id) return { ok: false, error: "No listing given" };
  try {
    if (published) await r.sadd(PUBLISHED_KEY, String(id));
    else await r.srem(PUBLISHED_KEY, String(id));
    return { ok: true, published: Boolean(published) };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

export function visibilityConfigured() {
  return Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);
}
