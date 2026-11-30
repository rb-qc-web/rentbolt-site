import { Redis } from "@upstash/redis";

// Which listings are on the public site: one on/off switch per listing,
// flipped from the admin Listings page.
//
// - Every listing that was on the site when the switch arrived starts ON.
// - A listing that arrives in monday afterwards starts OFF (a draft) until
//   someone switches it on.
// - A listing marked Leased in monday leaves the site regardless: it never
//   reaches this code (lib/monday.js drops it).
//
// Stored as a list of the monday item ids that are switched on. Keyed by item
// id, never by slug: the slug is built from the street name and changes when
// someone fills in a missing Location.

const ON_KEY = "rentbolt:published:v3";
const SEEDED_KEY = "rentbolt:published:seeded:v3";
// "Ever seen" — every id that has been through this code. A listing in monday
// but not in here is genuinely new, so it starts as a draft.
const SEEN_KEY = "rentbolt:published:seen:v3";

// The previous system: a list of hidden slugs. Read once, when the switches
// are first created, so a listing someone took down stays down.
const OLD_HIDDEN_KEY = "rentbolt:hidden:v1";

function redis() {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) return null;
  return new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
  });
}

const parseJson = (v) => (typeof v === "string" ? JSON.parse(v) : v);

/** What a listing has and lacks — the admin checklist. Decides nothing. */
export function listingChecks(b) {
  return {
    location: b.hasLocation !== undefined ? Boolean(b.hasLocation) : !isGenericName(b),
    photo: Boolean(b.photoGallery?.length || b.photoUrl),
    price: Number(b.startingPrice) > 0,
    units: Boolean(b.beds?.length),
    description: Boolean(b.description?.trim()),
  };
}

export function isComplete(b) {
  const c = listingChecks(b);
  return c.location && c.photo && c.price;
}

// Listings saved before the hasLocation field existed: a name like
// "Montreal Apartments" means monday had no street for it.
function isGenericName(b) {
  return new Set(["Apartments", `${b.city} Apartments`, `${b.area} Apartments`]).has(b.name);
}

/**
 * Marks every building with `published: true|false`.
 *
 * Fails OPEN: if the switches cannot be read, every listing shows, exactly as
 * the site behaved before switches existed. A Redis blip must never empty the
 * site — this morning showed what that costs.
 */
export async function applyPublishState(buildings, { lastGoodKey } = {}) {
  const allOn = () => { for (const b of buildings) b.published = true; };
  const r = redis();
  if (!r) { allOn(); return; }

  let on, seen, seeded;
  try {
    [on, seen, seeded] = await Promise.all([r.smembers(ON_KEY), r.smembers(SEEN_KEY), r.get(SEEDED_KEY)]);
  } catch {
    allOn();
    return;
  }

  if (!seeded || seeded === "seeding") {
    // Before the switches exist (or while they are being created): everything
    // shows, as it always has.
    allOn();
    // Awaited: a serverless function may be frozen the moment it responds.
    if (!seeded) await seed(r, buildings, lastGoodKey).catch(err => console.error("[Publish] seed failed:", err.message));
    return;
  }

  const onSet = new Set((on || []).map(String));
  const seenSet = new Set((seen || []).map(String));
  const fresh = [];
  for (const b of buildings) {
    const id = String(b.id);
    b.published = onSet.has(id);
    if (!seenSet.has(id)) fresh.push(id);
  }
  // Note genuinely new listings as seen, so they stay drafts rather than being
  // treated as "was always there" by anything later.
  if (fresh.length) r.sadd(SEEN_KEY, ...fresh).catch(() => {});
}

/**
 * Creates the switches once: ON for every listing on the site right now.
 *
 * "Right now" is the union of the current list and the last complete pull, so
 * a city whose board happened to fail at this moment is not mistaken for a
 * set of brand-new drafts.
 */
async function seed(r, buildings, lastGoodKey) {
  const got = await r.set(SEEDED_KEY, "seeding", { nx: true, ex: 300 });
  if (!got) return;

  const ids = new Set(buildings.map(b => String(b.id)));
  const slugById = new Map(buildings.map(b => [String(b.id), b.slug]));
  if (lastGoodKey) {
    try {
      const lg = parseJson(await r.get(lastGoodKey));
      if (Array.isArray(lg)) for (const b of lg) { ids.add(String(b.id)); if (!slugById.has(String(b.id))) slugById.set(String(b.id), b.slug); }
    } catch { /* the current list alone is still everything on the site */ }
  }

  let hidden = new Set();
  try { hidden = new Set(await r.smembers(OLD_HIDDEN_KEY)); } catch { /* none */ }

  const all = [...ids];
  const on = all.filter(id => !hidden.has(slugById.get(id)));
  for (let i = 0; i < all.length; i += 200) await r.sadd(SEEN_KEY, ...all.slice(i, i + 200));
  for (let i = 0; i < on.length; i += 200) await r.sadd(ON_KEY, ...on.slice(i, i + 200));
  await r.set(SEEDED_KEY, new Date().toISOString());
  console.log(`[Publish] Switches created: ${on.length} on, ${all.length - on.length} off (previously hidden)`);
}

/** @returns {Promise<{ok: boolean, published?: boolean, error?: string}>} */
export async function setPublished(id, published) {
  const r = redis();
  if (!r) return { ok: false, error: "Redis is not configured" };
  if (!id) return { ok: false, error: "No listing given" };
  try {
    if (published) await r.sadd(ON_KEY, String(id));
    else await r.srem(ON_KEY, String(id));
    await r.sadd(SEEN_KEY, String(id));
    return { ok: true, published: Boolean(published) };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

export function visibilityConfigured() {
  return Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);
}
