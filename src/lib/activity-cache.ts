import "server-only";
import { unstable_cache } from "next/cache";
import type { ActivitySnapshot } from "@/lib/activity-calendar";
import { ActivityFetchError } from "@/lib/activity-http";

const refreshSeconds = 3600;

export function isActivityStale(fetchedAt: string, now = Date.now()) {
  return now - Date.parse(fetchedAt) >= refreshSeconds * 1000;
}

export function cacheActivity<T>(
  provider: string,
  username: string,
  fetchActivity: () => Promise<T>,
) {
  let refresh: Promise<ActivitySnapshot<T>> | undefined;
  let nextAttempt = 0;

  const load = unstable_cache(
    async () => {
      if (refresh) return refresh;
      if (Date.now() < nextAttempt) throw new ActivityFetchError("unavailable");

      refresh = (async () => {
        try {
          const data = await fetchActivity();
          return { data, fetchedAt: new Date().toISOString() };
        } catch (error) {
          nextAttempt =
            error instanceof ActivityFetchError && error.retryAt
              ? error.retryAt
              : Date.now() + 15_000;
          throw error instanceof ActivityFetchError
            ? error
            : new ActivityFetchError("unavailable");
        } finally {
          refresh = undefined;
        }
      })();

      return refresh;
    },
    ["coding-activity-v1", provider, username],
    { revalidate: refreshSeconds },
  );

  // A failed revalidation throws inside the data cache, preserving its last
  // successful value. Only a cold failure reaches the unavailable UI.
  return () => load().catch(() => null);
}
