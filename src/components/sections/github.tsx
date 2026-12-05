import { Suspense } from "react";
import { connection } from "next/server";
import { ArrowUpRight, Star } from "lucide-react";
import { profile } from "@/data/portfolio";
import { getGitHub } from "@/lib/github";
import {
  activityStatistics,
  buildActivityCalendar,
} from "@/lib/activity-calendar";
import { SectionHeading } from "./section-heading";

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

function Loading() {
  return (
    <div className="panel panel-pad" role="status">
      <p>Loading public GitHub activity…</p>
    </div>
  );
}

async function Activity() {
  await connection();
  const {
    count,
    repos,
    events,
    activity: contributions,
    limited,
  } = await getGitHub();
  const calendar =
    contributions && buildActivityCalendar(contributions.data.days, new Date());
  const totals = calendar && activityStatistics(calendar.days);
  const featured =
    repos
      ?.filter((repo) => !repo.fork)
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 4) ?? [];
  const languages = Array.from(
    new Set(repos?.flatMap((repo) => (repo.language ? [repo.language] : []))),
  ).slice(0, 7);
  const activity =
    events
      ?.flatMap((event) => {
        const action = event.type && activityLabels[event.type];
        return action ? [{ ...event, action }] : [];
      })
      .slice(0, 5) ?? [];

  return (
    <>
      {(count !== undefined || languages.length > 0) && (
        <div className="panel panel-pad github-summary">
          {count !== undefined && (
            <p>
              <strong>{count}</strong> public repositories
            </p>
          )}
          {languages.length > 0 && (
            <ul className="chips" aria-label="Primary repository languages">
              {languages.map((language) => (
                <li key={language} className="chip">
                  {language}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      {calendar && (
        <div className="panel panel-pad mt-4">
          <h3>Contribution calendar</h3>
          <div
            className="heatmap"
            aria-hidden="true"
            style={{
              gridTemplateColumns: `repeat(${calendar.columns}, minmax(0, 1fr))`,
            }}
          >
            {calendar.days.map(({ count, date, intensity }, index) => {
              const slot = calendar.offset + index;
              return (
                <i
                  key={date}
                  style={{
                    gridColumn: Math.floor(slot / 7) + 1,
                    gridRow: (slot % 7) + 1,
                  }}
                  data-level={intensity ?? undefined}
                  title={
                    count === null
                      ? `${date}: Unavailable`
                      : `${date}: ${count} contributions`
                  }
                />
              );
            })}
          </div>
          <p className="timestamp">
            {totals
              ? `${totals.total} contributions in the past 365 days · ${totals.activeDays} active days · ${totals.currentStreak}-day current streak · ${totals.longestStreak}-day longest streak`
              : "The calendar is incomplete."}
          </p>
        </div>
      )}
      {(featured.length > 0 || activity.length > 0) && (
        <div className="github-grid">
          {featured.length > 0 && (
            <article className="panel panel-pad">
              <h3>Featured repositories</h3>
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
            </article>
          )}
          {activity.length > 0 && (
            <article className="panel panel-pad">
              <h3>Recent public activity</h3>
              <ul className="github-list">
                {activity.map(({ id, created_at, repo, action }) => (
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
            </article>
          )}
        </div>
      )}
      {count === undefined && !repos && !events && !calendar && (
        <div className="panel panel-pad">
          <p>
            {limited
              ? "Live GitHub data is temporarily limited. Visit GitHub for the latest activity."
              : "Live GitHub activity is currently unavailable. Visit GitHub to browse public repositories."}
          </p>
        </div>
      )}
    </>
  );
}

export function GitHub() {
  return (
    <section id="github" className="shell section" tabIndex={-1}>
      <div className="flex flex-wrap items-start justify-between gap-x-5">
        <SectionHeading title="GitHub Activity" />
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          @{profile.githubUsername}{" "}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <Suspense fallback={<Loading />}>
        <Activity />
      </Suspense>
    </section>
  );
}
