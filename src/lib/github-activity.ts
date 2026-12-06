import "server-only";
import { z } from "zod";
import { profile } from "@/data/portfolio";
import { cacheActivity } from "@/lib/activity-cache";
import { activityPeriod, type ActivityLevel } from "@/lib/activity-calendar";
import { ActivityFetchError, fetchActivityGraphQL } from "@/lib/activity-http";

const count = z.number().int().nonnegative();
const levels = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
} satisfies Record<string, ActivityLevel>;

const day = z.object({
  date: z.iso.date(),
  contributionCount: count,
  contributionLevel: z.enum([
    "NONE",
    "FIRST_QUARTILE",
    "SECOND_QUARTILE",
    "THIRD_QUARTILE",
    "FOURTH_QUARTILE",
  ]),
});

const response = z.object({
  data: z.object({
    user: z.object({
      login: z.string(),
      repositories: z.object({ totalCount: count }),
      contributionsCollection: z.object({
        contributionCalendar: z.object({
          totalContributions: count,
          weeks: z
            .array(z.object({ contributionDays: z.array(day).max(7) }))
            .max(54),
        }),
      }),
    }),
  }),
});

const query = `query PortfolioContributions($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    login
    repositories(privacy: PUBLIC, ownerAffiliations: [OWNER]) { totalCount }
    contributionsCollection(from: $from, to: $to) {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}`;

async function fetchGitHubActivity() {
  const token = process.env.GITHUB_TOKEN?.trim();
  if (!token) throw new ActivityFetchError("missing-token");
  const now = new Date();
  const { start, end } = activityPeriod(now);
  const payload = await fetchActivityGraphQL(
    "https://api.github.com/graphql",
    query,
    {
      login: profile.githubUsername,
      from: `${start}T00:00:00.000Z`,
      to: now.toISOString(),
    },
    {
      Authorization: `Bearer ${token}`,
      "User-Agent": "aryan-prakash-portfolio",
    },
  );
  const parsed = response.safeParse(payload);
  if (
    !parsed.success ||
    parsed.data.data.user.login.toLowerCase() !==
      profile.githubUsername.toLowerCase()
  ) {
    throw new ActivityFetchError("invalid-response");
  }

  const { repositories, contributionsCollection } = parsed.data.data.user;
  const { totalContributions, weeks } =
    contributionsCollection.contributionCalendar;
  const days = weeks
    .flatMap(({ contributionDays }) => contributionDays)
    .filter(({ date }) => date >= start && date <= end)
    .map(({ date, contributionCount, contributionLevel }) => ({
      date,
      count: contributionCount,
      intensity: levels[contributionLevel],
    }));

  if (
    !days.length ||
    new Set(days.map(({ date }) => date)).size !== days.length ||
    (days.length === 365 &&
      days.reduce((sum, { count }) => sum + count, 0) !== totalContributions)
  ) {
    throw new ActivityFetchError("invalid-response");
  }

  return { publicRepositories: repositories.totalCount, days };
}

const load = cacheActivity(
  "github",
  profile.githubUsername,
  fetchGitHubActivity,
);

export function getGitHubActivity() {
  const token = process.env.GITHUB_TOKEN?.trim();
  return token && token !== "your_github_token_here"
    ? load()
    : Promise.resolve({ snapshot: null, error: "missing-token" } as const);
}
