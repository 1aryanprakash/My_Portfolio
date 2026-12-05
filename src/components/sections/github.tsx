import { connection } from "next/server";
import { ArrowUpRight, Star } from "lucide-react";
import { profile } from "@/data/portfolio";
import { getGitHub } from "@/lib/github";
import { buildActivityCalendar } from "@/lib/activity-calendar";
import {
  ActivityCard,
  ActivityMetrics,
  calendarMetrics,
} from "@/components/activity/activity-card";
import { ContributionHeatmap } from "@/components/activity/contribution-heatmap";

export const githubCard = {
  id: "github",
  platform: "GitHub",
  username: profile.githubUsername,
  url: profile.github,
} as const;

const activityLabels: Record<string, string> = {
  PushEvent: "Pushed commits to",
  CreateEvent: "Created a branch, tag, or repository in",
  PullRequestEvent: "Worked on a pull request in",
  IssuesEvent: "Worked on an issue in",
  IssueCommentEvent: "Commented in",
  WatchEvent: "Starred",
  ForkEvent: "Forked",
  ReleaseEvent: "Published activity for a release in",
};

const formatDate = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export async function GitHub() {
  await connection();
  const { count, repos, events, activity, limited } = await getGitHub();
  const calendar =
    activity && buildActivityCalendar(activity.data.days, new Date());
  const metrics = calendar
    ? calendarMetrics(calendar.days, "Contributions (365 days)")
    : [];
  if (count !== undefined)
    metrics.push({ label: "Public repositories", value: count });
  const featured =
    repos
      ?.filter((repo) => !repo.fork)
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 4) ?? [];
  const recent =
    events
      ?.flatMap((event) => {
        const action = event.type && activityLabels[event.type];
        return action ? [{ ...event, action }] : [];
      })
      .slice(0, 5) ?? [];

  return (
    <ActivityCard {...githubCard} fetchedAt={activity?.fetchedAt}>
      <ActivityMetrics values={metrics} />
      {calendar ? (
        <ContributionHeatmap
          calendar={calendar}
          platform="GitHub"
          unit="contribution"
        />
      ) : (
        <p className="activity-note">
          {limited
            ? "Live GitHub data is temporarily rate limited."
            : "The live GitHub contribution calendar is unavailable."}
        </p>
      )}
      {(featured.length > 0 || recent.length > 0) && (
        <details className="activity-details">
          <summary>Repositories and recent public events</summary>
          <div className="github-grid">
            {featured.length > 0 && (
              <div>
                <h4>Featured repositories</h4>
                <ul className="github-list">
                  {featured.map((repo) => (
                    <li key={repo.full_name}>
                      <a
                        className="text-link"
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {repo.name}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                      <span aria-label={`${repo.stargazers_count} stars`}>
                        <Star size={14} aria-hidden="true" />
                        {repo.stargazers_count}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {recent.length > 0 && (
              <div>
                <h4>Recent public activity</h4>
                <ul className="github-list">
                  {recent.map(({ id, created_at, repo, action }) => (
                    <li key={id} className="py-2">
                      <div>
                        {action}{" "}
                        <strong className="break-all">{repo.name}</strong>
                        <br />
                        <time dateTime={created_at} className="timestamp">
                          {formatDate.format(new Date(created_at))}
                        </time>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </details>
      )}
    </ActivityCard>
  );
}
