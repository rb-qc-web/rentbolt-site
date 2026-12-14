import { revalidatePath } from "next/cache";
import { refreshBuildingsCache } from "@/lib/monday";
import { invalidatePricing } from "@/lib/pricing";
import { checkAuthLimited } from "../admin/_auth";
import { rateLimit, tooMany } from "@/lib/rateLimit";


// Clears the buildings cache so the next page view pulls fresh data from
// monday. Run from the button on /admin/health.
//
// This used to read:
//
//     if (SECRET && searchParams.get("secret") !== SECRET) return 401;
//
// which is no gate at all when CACHE_REFRESH_SECRET is unset — the same shape
// of bug as ADMIN_PASSWORD being blank. Anyone could delete the cache in a
// loop, and every deletion forces a full refetch across all seven boards.
// That is both a free way to make the site slow for everyone and a free way to
// burn monday's query-complexity budget, which is what took Montreal down
// before.
//
// Now: admin password required, no exceptions, and throttled on top, because a
// refresh is expensive even when it is us asking.
export async function GET(request) {
  const auth = await checkAuthLimited(request);
  if (!auth.ok) return auth.response || Response.json({ error: auth.error }, { status: auth.status });

  // Authorised but still capped. A legitimate refresh is a once-in-a-while
  // action; a dozen in five minutes is a mistake or a stuck script.
  const rl = await rateLimit(request, { bucket: "cacherefresh", max: 6, windowSeconds: 300 });
  if (!rl.ok) return tooMany(rl.retryAfter, "Refresh already run several times. Wait a moment.");

  if (!process.env.UPSTASH_REDIS_REST_URL) {
    return Response.json({ error: "Redis not configured" }, { status: 500 });
  }

  try {
    // Mark the pricing snapshot stale FIRST, so the rebuild below fetches the
    // feed fresh. It used to run after the rebuild, which meant one click
    // rebuilt with the old prices and only the next run picked up the new
    // feed. Stale, not deleted: if the fetch fails the last good prices stay.
    const pricingQueued = await invalidatePricing();

    // Pull from monday now rather than deleting the copy: pages no longer
    // pull from monday themselves (see refreshBuildingsCache), so a delete
    // would just mean serving the backup until the next cron run.
    const { buildings, failures, kept } = await refreshBuildingsCache();
    // Rebuild the saved pages (home, city pages, listings) from the new copy,
    // instead of letting them show old data for up to an hour.
    try { revalidatePath("/", "layout"); } catch { /* search is live regardless */ }

    return Response.json({
      success: true,
      message: kept
        ? `Monday returned too little (${failures.length} board(s) failed), so the previous listings were kept.`
        : failures.length
          ? `Refreshed. ${failures.map(f => f.city).join(", ")} failed to load and kept their previous listings.`
          : `Refreshed: ${buildings.length} listings.`,
      buildings: buildings.length,
      boardFailures: failures,
      pricing: pricingQueued
        ? "Prices refetched from the feed."
        : "No pricing snapshot to refresh (feed not configured, or never fetched).",
    });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}

export const maxDuration = 60;
