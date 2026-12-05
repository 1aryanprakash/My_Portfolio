import "server-only";
import { z } from "zod";
import { profile } from "@/data/portfolio";

const count = z.number().int().nonnegative();
const accountSchema = z.object({ public_repos: count });
const repoSchema = z.array(
  z.object({
    name: z.string(),
    full_name: z.string(),
    html_url: z.url({ protocol: /^https$/, hostname: /^github\.com$/ }),
    private: z.boolean(),
    fork: z.boolean(),
    stargazers_count: count,
    language: z.string().nullable(),
  }),
);
const eventSchema = z.array(
  z.object({
    id: z.string(),
    type: z.string().nullable(),
    public: z.boolean(),
    repo: z.object({ name: z.string() }),
    created_at: z.iso.datetime(),
  }),
);
const calendarSchema = z.object({
  data: z.object({
    user: z.object({
      contributionsCollection: z.object({
        restrictedContributionsCount: count,
        contributionCalendar: z.object({
          totalContributions: count,
          weeks: z
            .array(
              z.object({
                contributionDays: z
                  .array(
                    z.object({
                      contributionCount: count,
                      date: z.iso.date(),
                      weekday: z.number().int().min(0).max(6),
                    }),
                  )
                  .max(7),
              }),
            )
            .max(54),
        }),
      }),
    }),
  }),
});

type GitHubResult<T> = { data: T } | { error: "rate-limit" | "unavailable" };

const api = "https://api.github.com";
const user = encodeURIComponent(profile.githubUsername);
const token = process.env.GITHUB_TOKEN?.trim();
const refreshSeconds = 3600;
const cooldowns = new Map<"rest" | "graphql", number>();
const removedProjectNames = new Set([
  "syncbeat",
  "salonbooking",
  "salonbookingplatform",
]);

function isPortfolioRepository(fullName: string) {
  const name = fullName.slice(fullName.lastIndexOf("/") + 1);
  return !removedProjectNames.has(name.toLowerCase().replace(/[-_]/g, ""));
}

function retryDelay(response: Response) {
  const now = Date.now();
  const retryAfter = response.headers.get("retry-after");
  const reset = response.headers.get("x-ratelimit-reset");
  const retryMs =
    retryAfter === null
      ? 0
      : /^\d+$/.test(retryAfter)
        ? Number(retryAfter) * 1000
        : Date.parse(retryAfter) - now;
  const resetMs =
    reset !== null && response.headers.get("x-ratelimit-remaining") === "0"
      ? Number(reset) * 1000 - now
      : 0;
  return Math.min(86400_000, Math.max(60_000, retryMs || 0, resetMs || 0));
}

async function github<T>(
  path: string,
  schema: z.ZodType<T>,
  body?: string,
): Promise<GitHubResult<T>> {
  const channel = body ? "graphql" : "rest";
  if ((cooldowns.get(channel) ?? 0) > Date.now())
    return { error: "rate-limit" };

  try {
    const request = (accessToken?: string) =>
      fetch(`${api}${path}`, {
        method: body ? "POST" : "GET",
        body,
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "aryan-prakash-portfolio",
          "X-GitHub-Api-Version": "2022-11-28",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
          ...(body ? { "Content-Type": "application/json" } : {}),
        },
        signal: AbortSignal.timeout(2200),
        cache: "force-cache",
        next: { revalidate: refreshSeconds },
      });
    const initial = await request(token);
    const response =
      initial.status === 401 && !body && token ? await request() : initial;

    if (!response.ok) {
      const forbidden = response.status === 403 ? await response.text() : "";
      const limited =
        response.status === 429 ||
        (response.status === 403 &&
          (response.headers.has("retry-after") ||
            response.headers.get("x-ratelimit-remaining") === "0" ||
            /rate limit/i.test(forbidden)));
      if (limited) {
        cooldowns.set(channel, Date.now() + retryDelay(response));
        return { error: "rate-limit" };
      }
      return { error: "unavailable" };
    }

    const value: unknown = await response.json();
    if (body && graphqlRateLimited(value)) {
      cooldowns.set(channel, Date.now() + retryDelay(response));
      return { error: "rate-limit" };
    }
    const parsed = schema.safeParse(value);
    return parsed.success ? { data: parsed.data } : { error: "unavailable" };
  } catch {
    return { error: "unavailable" };
  }
}

const graphErrors = z.object({
  errors: z.array(z.object({ type: z.string().optional() })),
});
function graphqlRateLimited(value: unknown) {
  const result = graphErrors.safeParse(value);
  return (
    result.success &&
    result.data.errors.some(({ type }) => type === "RATE_LIMITED")
  );
}

const calendarQuery = `query Contributions($login: String!) {
  user(login: $login) {
    contributionsCollection {
      restrictedContributionsCount
      contributionCalendar {
        totalContributions
        weeks { contributionDays { contributionCount date weekday } }
      }
    }
  }
}`;

export async function getGitHub() {
  const [account, repos, events, graph] = await Promise.all([
    github(`/users/${user}`, accountSchema),
    github(
      `/users/${user}/repos?type=owner&sort=updated&per_page=50`,
      repoSchema,
    ),
    github(`/users/${user}/events/public?per_page=30`, eventSchema),
    token
      ? github(
          "/graphql",
          calendarSchema,
          JSON.stringify({
            query: calendarQuery,
            variables: { login: profile.githubUsername },
          }),
        )
      : undefined,
  ]);

  const collection =
    graph && "data" in graph
      ? graph.data.data.user.contributionsCollection
      : undefined;

  return {
    count: "data" in account ? account.data.public_repos : undefined,
    repos:
      "data" in repos
        ? repos.data.filter(
            (repo) => !repo.private && isPortfolioRepository(repo.full_name),
          )
        : undefined,
    events:
      "data" in events
        ? events.data.filter(
            (event) => event.public && isPortfolioRepository(event.repo.name),
          )
        : undefined,
    calendar:
      collection?.restrictedContributionsCount === 0
        ? collection.contributionCalendar
        : undefined,
    limited: [account, repos, events, graph].some(
      (result) => result && "error" in result && result.error === "rate-limit",
    ),
  };
}
