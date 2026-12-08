import { checkAuthLimited } from "../_auth";
import { fetchAllBuildings } from "@/lib/monday";
import { saveEdit, cleanUnits } from "@/lib/listingEdits";
import { listingChecks } from "@/lib/visibility";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

// One listing for the admin editor: what the site shows, what monday says,
// and which fields were edited on the website. Saving writes website edits
// only — nothing here ever writes to monday.

function detail(b) {
  return {
    id: String(b.id),
    slug: b.slug,
    name: b.name,
    mondayName: b._admin?.mondayName || "",
    mondayUrl: b._admin?.boardId ? `https://rentbolt-team.monday.com/boards/${b._admin.boardId}/pulses/${b.id}` : "",
    city: b.city,
    published: Boolean(b.published),
    checks: listingChecks(b),
    photos: b.photoGallery?.length ? b.photoGallery : (b.photoUrl ? [b.photoUrl] : []),
    description: b.description || "",
    units: (b.unitPrices || []).map(u => ({ type: u.type, price: u.price ?? null })),
    monday: {
      description: b._admin?.monday?.description ?? b.description ?? "",
      units: (b._admin?.monday?.unitPrices ?? b.unitPrices ?? []).map(u => ({ type: u.type, price: u.price ?? null })),
    },
    edited: {
      description: Boolean(b._admin?.edited?.description),
      units: Boolean(b._admin?.edited?.units),
    },
  };
}

async function find(id) {
  const all = await fetchAllBuildings();
  return all.find(b => String(b.id) === String(id)) || null;
}

export async function GET(request) {
  const auth = await checkAuthLimited(request);
  if (!auth.ok) return auth.response || Response.json({ error: auth.error }, { status: auth.status });

  const id = new URL(request.url).searchParams.get("id");
  if (!id) return Response.json({ error: "No listing given" }, { status: 400 });
  const b = await find(id);
  if (!b) return Response.json({ error: "Listing not found. It may have been marked Leased in Monday." }, { status: 404 });
  return Response.json({ listing: detail(b) });
}

export async function POST(request) {
  const auth = await checkAuthLimited(request);
  if (!auth.ok) return auth.response || Response.json({ error: auth.error }, { status: auth.status });

  let body;
  try { body = await request.json(); }
  catch { return Response.json({ error: "Invalid request" }, { status: 400 }); }

  const id = String(body?.id || "").trim();
  if (!id || !(await find(id))) return Response.json({ error: "Unknown listing" }, { status: 400 });

  // Only the fields sent are changed; null means "use Monday's again".
  const patch = {};
  if ("description" in body) {
    if (body.description !== null && typeof body.description !== "string") {
      return Response.json({ error: "Description must be text" }, { status: 400 });
    }
    patch.description = body.description;
  }
  if ("units" in body) {
    if (body.units !== null) {
      const units = cleanUnits(body.units);
      if (!units) return Response.json({ error: "Units must be a list" }, { status: 400 });
      const named = (body.units || []).filter(u => String(u?.type ?? "").trim()).length;
      if (named !== units.length) return Response.json({ error: "Too many unit types (30 max)" }, { status: 400 });
    }
    patch.units = body.units;
  }
  if (!Object.keys(patch).length) return Response.json({ error: "Nothing to save" }, { status: 400 });

  try {
    await saveEdit(id, patch);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
  // The editor reloads with a GET afterwards, which reads through the same
  // path the site uses — so it shows exactly what visitors now see.
  return Response.json({ ok: true });
}
