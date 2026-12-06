import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { buttonVariants } from "@/components/ui/button";
import { isActivityStale } from "@/lib/activity-cache";
import { activityStatistics, type ActivityDay } from "@/lib/activity-calendar";
import type { ActivityFailure } from "@/lib/activity-http";

type Platform = "GitHub" | "LeetCode";
type Metric = { label: string; value: number; suffix?: string };
type CardProps = {
  platform: Platform;
  username: string;
  url: string;
  id?: string;
  fetchedAt?: string;
  children: React.ReactNode;
};

const displayNumber = new Intl.NumberFormat("en");
const displayUpdated = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "UTC",
  timeZoneName: "short",
});

export function ActivityCard({
  platform,
  username,
  url,
  id,
  fetchedAt,
  children,
}: CardProps) {
  const Icon = platform === "GitHub" ? FaGithub : SiLeetcode;

  return (
    <article id={id} className="panel panel-pad activity-card">
      <header className="activity-card-header">
        <div className="activity-platform">
          <div
            className={
              platform === "LeetCode"
                ? "activity-icon activity-icon-leetcode"
                : "activity-icon"
            }
          >
            <Icon size={23} aria-hidden="true" />
          </div>
          <div>
            <h3>{platform}</h3>
            <p>@{username}</p>
          </div>
        </div>
        <a
          className={buttonVariants({ size: "small" })}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          View {platform} Profile <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </header>
      {children}
      {fetchedAt && (
        <p className="activity-updated">
          Last updated{" "}
          <time dateTime={fetchedAt}>
            {displayUpdated.format(new Date(fetchedAt))}
          </time>
          {isActivityStale(fetchedAt) && " · Cached data may be outdated."}
        </p>
      )}
    </article>
  );
}

export function ActivityLoading(
  props: Omit<CardProps, "children" | "fetchedAt">,
) {
  return (
    <ActivityCard {...props}>
      <div className="activity-loading" role="status">
        <p>Loading {props.platform} activity…</p>
        <div aria-hidden="true" />
      </div>
    </ActivityCard>
  );
}

export function ActivityUnavailable({
  platform,
  reason,
}: {
  platform: Platform;
  reason: ActivityFailure;
}) {
  const messages: Record<ActivityFailure, string> = {
    "missing-token":
      "The GitHub contribution calendar is awaiting server configuration.",
    authentication: `${platform} rejected the server credentials.`,
    "rate-limited": `${platform} has temporarily limited activity requests.`,
    network: `The server could not reach ${platform}. View the public profile for activity.`,
    timeout: `${platform} took too long to respond. View the public profile for activity.`,
    "invalid-response": `${platform} returned activity data the portfolio could not verify.`,
    unavailable: `Live ${platform} activity is temporarily unavailable.`,
  };
  return <p className="activity-note">{messages[reason]}</p>;
}

export function ActivityMetrics({ values }: { values: Metric[] }) {
  if (values.length === 0) return null;
  return (
    <dl className="activity-metrics">
      {values.map(({ label, value, suffix }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {displayNumber.format(value)}
            {suffix && <span> {suffix}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function calendarMetrics(
  days: ActivityDay[],
  totalLabel: string,
): Metric[] {
  const values = activityStatistics(days);
  if (!values) return [];
  return [
    { label: totalLabel, value: values.total },
    { label: "Active days", value: values.activeDays },
    {
      label: "Current streak",
      value: values.currentStreak,
      suffix: values.currentStreak === 1 ? "day" : "days",
    },
    {
      label: "Longest streak",
      value: values.longestStreak,
      suffix: values.longestStreak === 1 ? "day" : "days",
    },
  ];
}
