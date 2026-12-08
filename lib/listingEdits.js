import { Redis } from "@upstash/redis";
import { bedroomsFromUnitTypes } from "./unitTypes";
import { getGalleries } from "./galleryStore";

// Edits made on the website, per listing.
//
// Monday proposes a listing; the website confirms it. A field edited here
// (description, unit prices) wins over monday from then on, and nothing is
// ever written back to monday — monday edits are monday edits. "Use Monday's"
// in the admin clears the edit and the field follows monday again.
//
// Stored per monday item id, with no expiry, away from the listings cache, so
// a cache refresh or a monday outage never touches them.

const KEY = (id) => `rentbolt:edits:v1:${id}`;

function redis() {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) return null;
  return new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
  });
}

const parse = (v) => {
  if (!v) return null;
  if (typeof v === "object") return v;
  try { return JSON.parse(v); } catch { return null; }
};

/** Clean a list of unit rows from the admin: named, priced in whole dollars. */
export function cleanUnits(units) {
  if (!Array.isArray(units)) return null;
  return units
    .map(u => ({
      type: String(u?.type ?? "").trim().slice(0, 60),
      price: Number.isFinite(Number(u?.price)) && Number(u.price) > 0 ? Math.round(Number(u.price)) : null,
    }))
    .filter(u => u.type)
    .slice(0, 30);
}

export async function getEdit(id) {
  const r = redis();
  if (!r) return null;
  try { return parse(await r.get(KEY(id))); } catch { return null; }
}

/**
 * Saves part of a listing's edits. A field set to `null` is cleared, so it
 * follows monday again; a field left out is untouched.
 */
export async function saveEdit(id, patch) {
  const r = redis();
  if (!r) throw new Error("Redis is not configured");
  const current = (await getEdit(id)) || {};
  const next = { ...current };
  if ("description" in patch) {
    if (patch.description === null) delete next.description;
    else next.description = String(patch.description).slice(0, 8000);
  }
  if ("units" in patch) {
    if (patch.units === null) delete next.units;
    else next.units = cleanUnits(patch.units);
  }
  const hasAny = "description" in next || "units" in next;
  if (hasAny) {
    next.updatedAt = new Date().toISOString();
    await r.set(KEY(id), JSON.stringify(next));
  } else {
    await r.del(KEY(id));
  }
  return hasAny ? next : null;
}

/**
 * Applies website edits and photo galleries to the listings, at read time, so
 * a save shows on the next page view instead of after the next refresh.
 *
 * Keeps monday's own values under `_admin.monday`, for the admin editor's
 * "Monday says…" and "Use Monday's". `_admin` never reaches a public page.
 * Any failure leaves the listings exactly as monday sent them.
 */
export async function applyEdits(buildings) {
  const r = redis();
  if (!r || !buildings.length) return;
  const ids = buildings.map(b => String(b.id));

  let edits = [];
  let galleries = {};
  try {
    [edits, galleries] = await Promise.all([
      r.mget(...ids.map(KEY)),
      getGalleries(ids),
    ]);
  } catch (err) {
    console.warn("[Edits] could not read edits:", err.message);
    return;
  }

  buildings.forEach((b, i) => {
    b._admin = b._admin || {};
    b._admin.monday = {
      description: b.description || "",
      unitPrices: b.unitPrices || [],
    };
    b._admin.edited = {};

    const g = galleries[ids[i]];
    if (g?.length) {
      b.photoGallery = g;
      b.photo = g[0];
      b.photoUrl = g[0];
    }

    const e = parse(edits?.[i]);
    if (!e) return;
    if (typeof e.description === "string") {
      b.description = e.description;
      b._admin.edited.description = e.updatedAt || true;
    }
    if (Array.isArray(e.units)) {
      b.unitPrices = e.units;
      const prices = e.units.map(u => u.price).filter(p => p > 0);
      b.startingPrice = prices.length ? Math.min(...prices) : 0;
      b.price = b.startingPrice;
      // Bed filters follow the edited unit types. A list with no recognisable
      // bedroom counts ("Loft") keeps monday's, so the listing stays findable.
      const beds = bedroomsFromUnitTypes(e.units);
      if (beds.length) { b.beds = beds; b.bedrooms = beds; }
      b._admin.edited.units = e.updatedAt || true;
    }
  });
}
