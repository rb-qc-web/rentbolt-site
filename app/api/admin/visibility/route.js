import { revalidatePath } from "next/cache";
import { checkAuthLimited } from "../_auth";
import { fetchAllBuildings } from "@/lib/monday";
import { setPublished, visibilityConfigured, listingChecks, isComplete } from "@/lib/visibility";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

// Every listing monday has, whether it is on the site, and the switch.
//
// Reads the cached list rather than monday directly — this is a switch, not a
// sync, and there is no reason to spend query budget to draw a list of names.
// Admin only: it returns monday's own item names, which carry the landlord's
// building name and civic number.

export async function GET(request) {
  const auth = await checkAuthLimited(request);
  if (!auth.ok) return auth.response || Response.json({ error: auth.error }, { status: auth.status });

  if (!visibilityConfigured()) {
    return Response.json({ error: "Redis is not configured, so the publish switch cannot be stored." }, { status: 503 });
  }

  try {
    const all = await fetchAllBuildings();
    const buildings = all
      .map(b => {
        const checks = listingChecks(b);
        return {
          id: String(b.id),
          slug: b.slug,
          name: b.name,
          mondayName: b._admin?.mondayName || "",
          mondayUrl: b._admin?.boardId
            ? `https://rentbolt-team.monday.com/boards/${b._admin.boardId}/pulses/${b.id}`
            : "",
          city: b.city,
          photo: b.photoGallery?.[0] || b.photoUrl || "",
          published: Boolean(b.published),
          complete: isComplete(b),
          checks,
          // Kept for the admin home page's "needs attention" count.
          noUnits: !checks.units,
          noPrice: !checks.price,
        };
      })
      .sort((a, b) => a.city.localeCompare(b.city) || (a.mondayName || a.name).localeCompare(b.mondayName || b.name));

    const published = buildings.filter(b => b.published).length;
    return Response.json({
      total: buildings.length,
      published,
      drafts: buildings.length - published,
      ready: buildings.filter(b => !b.published && b.complete).length,
      buildings,
    });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  const auth = await checkAuthLimited(request);
  if (!auth.ok) return auth.response || Response.json({ error: auth.error }, { status: auth.status });

  let body;
  try { body = await request.json(); }
  catch { return Response.json({ error: "Invalid request" }, { status: 400 }); }

  const id = String(body?.id || "").trim();
  if (!id) return Response.json({ error: "No listing given" }, { status: 400 });

  // Only a listing we actually have can be switched, so a stray id cannot
  // quietly accumulate in the published list forever.
  const all = await fetchAllBuildings();
  if (!all.some(b => String(b.id) === id)) {
    return Response.json({ error: "Unknown listing" }, { status: 400 });
  }

  const result = await setPublished(id, Boolean(body?.published));
  if (!result.ok) return Response.json({ error: result.error }, { status: 500 });

  // Rebuild the cached pages now, so the change shows on the home page, city
  // pages and the listing's own page straight away rather than within the
  // next ten minutes.
  try { revalidatePath("/", "layout"); } catch { /* the search page is live anyway */ }

  return Response.json({ ok: true, id, published: result.published });
}
