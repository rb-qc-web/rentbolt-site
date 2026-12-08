import { revalidatePath } from "next/cache";
import { refreshBuildingsCache } from "@/lib/monday";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(request) {
  // Vercel cron sends this header — reject anything else
  const isVercelCron = request.headers.get("x-vercel-cron") === "1";
  const isSecret = request.headers.get("authorization") === `Bearer ${process.env.CRON_SECRET}`;
  
  if (!isVercelCron && !isSecret) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.UPSTASH_REDIS_REST_URL) {
    return Response.json({ error: "Redis not configured" }, { status: 500 });
  }

  const start = Date.now();

  try {
    const { buildings, failures, kept } = await refreshBuildingsCache();
    // Rebuild the saved pages (home, city pages, listings) from the new copy,
    // instead of letting them show old data for up to an hour.
    try { revalidatePath("/", "layout"); } catch { /* search is live regardless */ }

    const ms = Date.now() - start;
    console.log(`[Cron] Cache refreshed — ${buildings.length} buildings in ${ms}ms`);
    return Response.json({
      success: true,
      buildings: buildings.length,
      ms,
      boardFailures: failures,
      keptPreviousCopy: kept,
      perCity: buildings.reduce((m, b) => ((m[b.city] = (m[b.city] || 0) + 1), m), {}),
      warning: failures.length ? `${failures.length} board(s) failed to load` : undefined,
    });
  } catch (err) {
    console.error("[Cron] Refresh failed:", err.message);
    return Response.json({ error: err.message }, { status: 500 });
  }
}
