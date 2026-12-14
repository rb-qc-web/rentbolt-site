import { saveLead, forwardToMonday, leadsConfigured, recordDelivery } from "@/lib/leadStore";
import { rateLimit, tooMany } from "@/lib/rateLimit";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

// Public lead intake for the three site forms. One endpoint rather than three,
// because the validation, the storage and the Monday forward are identical and
// only the field set differs.
//
// Fields are whitelisted per kind, not copied wholesale from the body: this is
// an unauthenticated endpoint, so anything we accept is something a stranger
// can write into our Redis.

const str = (v, max) => String(v ?? "").trim().slice(0, max);

const strList = (v, maxItems, maxLen) =>
  (Array.isArray(v) ? v : [])
    .map((x) => str(x, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);

const num = (v, lo, hi) => {
  // "" is a blank field, not zero — Number("") would quietly become 0 and show
  // up as a $0 budget in the advisor's inbox.
  if (v === "" || v === null || v === undefined) return null;
  const n = Number(v);
  if (!Number.isFinite(n)) return null;
  return Math.min(hi, Math.max(lo, Math.round(n)));
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildRecord(kind, body) {
  const base = {
    kind,
    name: str(body?.name, 120),
    email: str(body?.email, 160).toLowerCase(),
    phone: str(body?.phone, 40),
    // The language of the page the form was submitted from, so whoever picks
    // the lead up knows which language to reply in. Whitelisted like every
    // other field: anything that is not a language we serve becomes "en".
    lang: ["en", "fr", "es"].includes(body?.lang) ? body.lang : "en",
  };

  if (kind === "tenant") {
    return {
      ...base,
      city: str(body?.city, 60),
      unitTypes: strList(body?.unitTypes, 12, 40),
      budgetMin: num(body?.budgetMin, 0, 100000),
      budgetMax: num(body?.budgetMax, 0, 100000),
      moveInDate: str(body?.moveInDate, 20),
      flexible: Boolean(body?.flexible),
      furnished: str(body?.furnished, 40),
      pets: str(body?.pets, 40),
      petTypes: strList(body?.petTypes, 6, 40),
      mustHaves: strList(body?.mustHaves, 20, 40),
      notes: str(body?.notes, 1500),
    };
  }

  if (kind === "landlord") {
    return {
      ...base,
      company: str(body?.company, 140),
      city: str(body?.city, 60),
      role: str(body?.role, 60),
      // Kept so leads captured before the form asked for a role still read
      // back correctly; nothing sends it any more.
      portfolio: str(body?.portfolio, 40),
      message: str(body?.message, 1500),
    };
  }

  if (kind === "agent") {
    // Applications to join the agent network (the /agents page). Choices are
    // stored as the English values the form sends, whatever the page language.
    return {
      ...base,
      city: str(body?.city, 60),
      languages: strList(body?.languages, 8, 30),
      availability: str(body?.availability, 40),
      experience: str(body?.experience, 60),
      message: str(body?.message, 1500),
    };
  }

  // visit
  return {
    ...base,
    visitType: body?.visitType === "virtual" ? "virtual" : "in-person",
    moveIn: str(body?.moveIn, 20),
    message: str(body?.message, 1500),
    building: {
      id: str(body?.building?.id, 40),
      slug: str(body?.building?.slug, 160),
      name: str(body?.building?.name, 160),
      city: str(body?.building?.city, 60),
    },
  };
}

export async function POST(request) {
  // Unauthenticated by necessity — it is a public form. Ten an hour per
  // address is far above what a real person needs and far below what makes
  // flooding the lead store worthwhile.
  const rl = await rateLimit(request, { bucket: "leads", max: 10, windowSeconds: 3600 });
  if (!rl.ok) return tooMany(rl.retryAfter);

  let body;
  try { body = await request.json(); }
  catch { return Response.json({ error: "Invalid request." }, { status: 400 }); }

  const kind = str(body?.kind, 20);
  if (!["tenant", "landlord", "visit", "agent"].includes(kind)) {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const record = buildRecord(kind, body);

  if (!record.name) {
    return Response.json({ error: "Please enter your name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(record.email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (kind === "tenant" && !record.city) {
    return Response.json({ error: "Please choose a city." }, { status: 400 });
  }
  if (kind === "tenant" && record.budgetMin && record.budgetMax && record.budgetMin > record.budgetMax) {
    const lo = record.budgetMax; record.budgetMax = record.budgetMin; record.budgetMin = lo;
  }

  if (!leadsConfigured()) {
    // Better a visible failure than a cheerful lie: the visitor is told to
    // contact us another way rather than being thanked for nothing.
    return Response.json(
      { error: "We couldn't submit your request right now. Please email rent@rentbolt.ca and we'll pick it up." },
      { status: 503 },
    );
  }

  let saved;
  try {
    saved = await saveLead(record);
  } catch {
    return Response.json(
      { error: "We couldn't submit your request right now. Please try again in a moment." },
      { status: 500 },
    );
  }

  // The lead is already safe in Redis, so a Monday failure stays invisible to
  // the visitor — but it is recorded on the lead itself, so it is visible to
  // us in the admin and can be retried. A log line alone was no good: nobody
  // reads server logs on a Friday night.
  // Agent applications are recruiting, not renter or owner leads: they stay
  // in the admin and are not pushed onto the Monday leads board.
  const fwd = saved.kind === "agent"
    ? { forwarded: false, reason: "not configured" }
    : await forwardToMonday(saved);
  await recordDelivery(saved.id, fwd);
  if (!fwd.forwarded && fwd.reason !== "not configured") {
    console.error("[leads] Monday forward failed:", fwd.reason);
  }

  return Response.json({ ok: true });
}
