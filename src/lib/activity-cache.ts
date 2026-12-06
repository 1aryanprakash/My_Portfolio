import "server-only";
import { unstable_cache } from "next/cache";
import type { ActivitySnapshot } from "@/lib/activity-calendar";
import { ActivityFetchError, type ActivityFailure } from "@/lib/activity-http";

const refreshSeconds = 3600;

export type ActivityResult<T> =
  | { snapshot: ActivitySnapshot<T>; error: null }
  | { snapshot: null; error: ActivityFailure };

export function isActivityStale(fetchedAt: string, now = Date.now()) {
  return now - Date.parse(fetchedAt) >= refreshSeconds * 1000;
}

export function cacheActivity<T>(
  provider: string,
  username: string,
  fetchActivity: () => Promise<T>,
) {
  let refresh: Promise<ActivitySnapshot<T>> | undefined;
  let cooldown: { until: number; failure: ActivityFetchError } | undefined;

  const load = unstable_cache(
    async () => {
      if (refresh) return refresh;
      if (cooldown && Date.now() < cooldown.until) throw cooldown.failure;

      refresh = (async () => {
        try {
          const data = await fetchActivity();
          return { data, fetchedAt: new Date().toISOString() };
        } catch (error) {
          const failure =
            error instanceof ActivityFetchError
              ? error
              : new ActivityFetchError("unavailable");
          cooldown = { until: failure.retryAt ?? Date.now() + 15_000, failure };
          console.warn(`[coding-activity] ${provider}: ${failure.message}`);
          throw failure;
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
  return async (): Promise<ActivityResult<T>> => {
    try {
      return { snapshot: await load(), error: null };
    } catch (error) {
      return {
        snapshot: null,
        error:
          error instanceof ActivityFetchError ? error.reason : "unavailable",
      };
    }
  };
}
