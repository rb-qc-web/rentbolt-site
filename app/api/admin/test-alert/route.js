import { checkAuthLimited } from "../_auth";
import { sendLeadAlert, alertsConfigured } from "@/lib/leadAlert";

export const dynamic = "force-dynamic";

// Sends one test alert to the lead-alert inbox, so the setup can be checked
// without filling in a form on the public site.
export async function GET(request) {
  const auth = await checkAuthLimited(request);
  if (!auth.ok) return auth.response || Response.json({ error: auth.error }, { status: auth.status });

  if (!alertsConfigured()) {
    return Response.json({
      sent: false,
      reason: "Not set up yet: add RESEND_API_KEY and LEAD_ALERT_TO in Vercel, then redeploy.",
      to: process.env.LEAD_ALERT_TO || null,
      hasKey: Boolean(process.env.RESEND_API_KEY),
    });
  }
  const result = await sendLeadAlert({}, { test: true });
  return Response.json({
    ...result,
    to: process.env.LEAD_ALERT_TO,
    from: process.env.LEAD_ALERT_FROM || "RentBolt Leads <onboarding@resend.dev> (test sender)",
  });
}
