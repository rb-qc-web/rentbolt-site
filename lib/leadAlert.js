import { leadToText } from "./leadStore";
import { meta } from "./brand";

// Emails the team when a lead comes in, through Resend (resend.com).
//
// Switched on by two settings in Vercel:
//   RESEND_API_KEY   the key from the Resend account
//   LEAD_ALERT_TO    who gets the alert; several addresses separated by commas
// Optional:
//   LEAD_ALERT_FROM  the sender. Until rentbolt.ca is verified in Resend, this
//                    stays the default test sender — which Resend only
//                    delivers to the email the Resend account was opened with.
//
// An alert is a convenience on top of the lead, never a condition of it: the
// lead is already saved before this runs, a failure here is recorded on the
// lead and logged, and the visitor never sees it.

const DEFAULT_FROM = "RentBolt Leads <onboarding@resend.dev>";
const TIMEOUT_MS = 6000;

const KIND = {
  visit: "Visit request",
  tenant: "Find a place",
  landlord: "Property partner",
  "saved-list": "Saved list",
};

export function alertsConfigured() {
  return Boolean(process.env.RESEND_API_KEY && recipients().length);
}

function recipients() {
  return String(process.env.LEAD_ALERT_TO || "")
    .split(",").map(s => s.trim()).filter(s => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s));
}

function siteBase() {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, "");
  // Until rentbolt.ca points at the site, links must use the address that
  // actually works, or every "open in admin" link in an alert is dead.
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return meta.url;
}

export function alertSubject(lead) {
  const kind = KIND[lead.kind] || "New lead";
  const where = lead.building?.name
    ? `${lead.building.name}${lead.building.city ? ` (${lead.building.city})` : ""}`
    : (lead.company || lead.city || "");
  const lang = lead.lang && lead.lang !== "en" ? ` [${lead.lang.toUpperCase()}]` : "";
  return `New lead: ${kind}${where ? ` — ${where}` : ""} — ${lead.name || "no name"}${lang}`;
}

export function alertBody(lead) {
  const base = siteBase();
  // leadToText links listings on rentbolt.ca; point them at the working site.
  const text = leadToText(lead).replaceAll("https://rentbolt.ca/", `${base}/`);
  return `${text}\n\nReply to this email to answer ${lead.name || "them"} directly.\nAll leads: ${base}/admin/leads\n`;
}

/**
 * Sends one alert. Never throws.
 * @returns {Promise<{sent: boolean, reason?: string, id?: string}>}
 */
export async function sendLeadAlert(lead, { test = false } = {}) {
  if (!process.env.RESEND_API_KEY) return { sent: false, reason: "not configured" };
  const to = recipients();
  if (!to.length) return { sent: false, reason: "not configured" };

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    // RESEND_API_URL exists only so tests can point at a stand-in.
    const res = await fetch(process.env.RESEND_API_URL || "https://api.resend.com/emails", {
      method: "POST",
      // Next caches fetches made from a GET route, POSTs included: without
      // this the test button "sent" the same email once and replayed it.
      cache: "no-store",
      signal: ctrl.signal,
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.LEAD_ALERT_FROM || DEFAULT_FROM,
        to,
        // Hitting reply in the inbox answers the renter, not the robot.
        ...(lead.email && !test ? { reply_to: lead.email } : {}),
        subject: test ? "RentBolt test alert — lead emails are working" : alertSubject(lead),
        text: test
          ? `This is a test from the RentBolt admin. New leads will arrive at this address like this one.\n\nAll leads: ${siteBase()}/admin/leads\n`
          : alertBody(lead),
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return { sent: false, reason: data?.message || `Resend error ${res.status}` };
    return { sent: true, id: data?.id };
  } catch (err) {
    return { sent: false, reason: err.name === "AbortError" ? "timed out" : [err.message, err.cause?.code || err.cause?.message].filter(Boolean).join(": ") };
  } finally {
    clearTimeout(timer);
  }
}
