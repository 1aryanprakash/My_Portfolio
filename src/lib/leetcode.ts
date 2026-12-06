import "server-only";
import { z } from "zod";
import { leetcode } from "@/data/coding";
import { cacheActivity } from "@/lib/activity-cache";
import { activityPeriod, rollingDates, utcDate } from "@/lib/activity-calendar";
import { ActivityFetchError, fetchActivityGraphQL } from "@/lib/activity-http";

const count = z.number().int().nonnegative();
const calendar = z
  .object({ submissionCalendar: z.string().nullable() })
  .nullable();
const response = z.object({
  data: z.object({
    matchedUser: z.object({
      username: z.string(),
      profile: z.object({ ranking: count.nullable().optional() }).nullable(),
      submitStatsGlobal: z.object({
        acSubmissionNum: z.array(z.object({ difficulty: z.string(), count })),
      }),
      current: calendar,
      previous: calendar.optional(),
    }),
  }),
});

const timestampCounts = z.record(z.string().regex(/^\d+$/), count);

const query = `query PortfolioActivity($username: String!, $first: Int!, $last: Int!, $includeFirst: Boolean!) {
  matchedUser(username: $username) {
    username
    profile { ranking }
    submitStatsGlobal { acSubmissionNum { difficulty count } }
    current: userCalendar(year: $last) { submissionCalendar }
    previous: userCalendar(year: $first) @include(if: $includeFirst) { submissionCalendar }
  }
}`;

function parseCalendar(
  calendar: z.infer<typeof response>["data"]["matchedUser"]["current"],
  year: number,
) {
  if (!calendar || calendar.submissionCalendar === null) return undefined;
  let json: unknown;
  try {
    json = JSON.parse(calendar.submissionCalendar);
  } catch {
    throw new ActivityFetchError("invalid-response");
  }

  const result = timestampCounts.safeParse(json);
  if (!result.success) throw new ActivityFetchError("invalid-response");

  const days = new Map<string, number>();
  for (const [value, submissions] of Object.entries(result.data)) {
    const timestamp = Number(value);
    const instant = new Date(timestamp * 1000);
    if (
      !Number.isSafeInteger(timestamp) ||
      timestamp % 86_400 !== 0 ||
      instant.getUTCFullYear() !== year
    ) {
      throw new ActivityFetchError("invalid-response");
    }
    const date = utcDate(instant);
    if (days.has(date)) throw new ActivityFetchError("invalid-response");
    days.set(date, submissions);
  }
  return days;
}

async function fetchLeetCodeActivity() {
  const now = new Date();
  const { start, end } = activityPeriod(now);
  const first = Number(start.slice(0, 4));
  const last = Number(end.slice(0, 4));
  const payload = await fetchActivityGraphQL(
    "https://leetcode.com/graphql/",
    query,
    { username: leetcode.username, first, last, includeFirst: first !== last },
    { Referer: leetcode.url, "User-Agent": "aryan-prakash-portfolio" },
  );
  const parsed = response.safeParse(payload);
  if (
    !parsed.success ||
    parsed.data.data.matchedUser.username.toLowerCase() !==
      leetcode.username.toLowerCase()
  ) {
    throw new ActivityFetchError("invalid-response");
  }

  const { submitStatsGlobal, profile, current, previous } =
    parsed.data.data.matchedUser;
  const byDifficulty = new Map(
    submitStatsGlobal.acSubmissionNum.map(({ difficulty, count }) => [
      difficulty,
      count,
    ]),
  );
  const solved = byDifficulty.get("All");
  const easy = byDifficulty.get("Easy");
  const medium = byDifficulty.get("Medium");
  const hard = byDifficulty.get("Hard");
  if (
    solved === undefined ||
    easy === undefined ||
    medium === undefined ||
    hard === undefined ||
    solved !== easy + medium + hard
  ) {
    throw new ActivityFetchError("invalid-response");
  }

  const currentDays = parseCalendar(current, last);
  const previousDays =
    first === last ? undefined : parseCalendar(previous ?? null, first);
  // LeetCode returns a sparse map for a successfully fetched year. Omitted days in
  // that year are confirmed zeroes. Entire missing calendars stay unavailable.
  const days = rollingDates(start).flatMap((date) => {
    const source =
      Number(date.slice(0, 4)) === last ? currentDays : previousDays;
    return source ? [{ date, count: source.get(date) ?? 0 }] : [];
  });

  return {
    solved,
    difficulty: { easy, medium, hard },
    ranking: profile?.ranking || null,
    days,
  };
}

export const getLeetCodeActivity = cacheActivity(
  "leetcode",
  leetcode.username,
  fetchLeetCodeActivity,
);
