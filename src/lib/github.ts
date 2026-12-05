import "server-only";
import { z } from "zod";
import { profile } from "@/data/portfolio";
import { getGitHubActivity } from "@/lib/github-activity";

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
type GitHubResult<T> = { data: T } | { error: "rate-limit" | "unavailable" };

const api = "https://api.github.com";
const user = encodeURIComponent(profile.githubUsername);
const token = process.env.GITHUB_TOKEN?.trim();
const refreshSeconds = 3600;
let cooldownUntil = 0;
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
): Promise<GitHubResult<T>> {
  if (cooldownUntil > Date.now()) return { error: "rate-limit" };

  try {
    const request = (accessToken?: string) =>
      fetch(`${api}${path}`, {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "aryan-prakash-portfolio",
          "X-GitHub-Api-Version": "2022-11-28",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
        signal: AbortSignal.timeout(2200),
        cache: "force-cache",
        next: { revalidate: refreshSeconds },
      });
    const initial = await request(token);
    const response =
      initial.status === 401 && token ? await request() : initial;

    if (!response.ok) {
      const forbidden = response.status === 403 ? await response.text() : "";
      const limited =
        response.status === 429 ||
        (response.status === 403 &&
          (response.headers.has("retry-after") ||
            response.headers.get("x-ratelimit-remaining") === "0" ||
            /rate limit/i.test(forbidden)));
      if (limited) {
        cooldownUntil = Date.now() + retryDelay(response);
        return { error: "rate-limit" };
      }
      return { error: "unavailable" };
    }

    const value: unknown = await response.json();
    const parsed = schema.safeParse(value);
    return parsed.success ? { data: parsed.data } : { error: "unavailable" };
  } catch {
    return { error: "unavailable" };
  }
}

export async function getGitHub() {
  const activityRequest = getGitHubActivity();
  const [account, repos, events, activity] = await Promise.all([
    activityRequest.then((result) =>
      result
        ? { data: { public_repos: result.data.publicRepositories } }
        : github(`/users/${user}`, accountSchema),
    ),
    github(
      `/users/${user}/repos?type=owner&sort=updated&per_page=50`,
      repoSchema,
    ),
    github(`/users/${user}/events/public?per_page=30`, eventSchema),
    activityRequest,
  ]);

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
    activity,
    limited: [account, repos, events].some(
      (result) => result && "error" in result && result.error === "rate-limit",
    ),
  };
}
