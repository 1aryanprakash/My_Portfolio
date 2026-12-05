import { Suspense } from "react";
import { connection } from "next/server";
import { ArrowUpRight } from "lucide-react";
import {
  ActivityCard,
  ActivityLoading,
  ActivityMetrics,
  calendarMetrics,
} from "@/components/activity/activity-card";
import { ContributionHeatmap } from "@/components/activity/contribution-heatmap";
import { DifficultyBreakdown } from "@/components/activity/difficulty-breakdown";
import { leetcode, otherCodingProfiles, topics } from "@/data/coding";
import { buildActivityCalendar } from "@/lib/activity-calendar";
import { getLeetCodeActivity } from "@/lib/leetcode";
import { GitHub, githubCard } from "./github";
import { SectionHeading } from "./section-heading";

const leetCodeCard = {
  id: "problem-solving",
  platform: "LeetCode",
  username: leetcode.username,
  url: leetcode.url,
} as const;

async function LeetCode() {
  await connection();
  const snapshot = await getLeetCodeActivity();
  if (!snapshot) {
    return (
      <ActivityCard {...leetCodeCard}>
        <p className="activity-note">
          Live LeetCode statistics and submission history are unavailable.
        </p>
      </ActivityCard>
    );
  }
  const { solved, ranking, difficulty, days } = snapshot.data;
  const calendar = buildActivityCalendar(days, new Date());

  return (
    <ActivityCard {...leetCodeCard} fetchedAt={snapshot.fetchedAt}>
      <ActivityMetrics
        values={[
          { label: "Unique problems solved", value: solved },
          ...(ranking === null
            ? []
            : [{ label: "Global ranking", value: ranking }]),
          ...calendarMetrics(calendar.days, "Submissions (365 days)"),
        ]}
      />
      <DifficultyBreakdown counts={difficulty} />
      {days.length > 0 ? (
        <ContributionHeatmap
          calendar={calendar}
          platform="LeetCode"
          unit="submission"
        />
      ) : (
        <p className="activity-note">
          LeetCode submission history is unavailable.
        </p>
      )}
    </ActivityCard>
  );
}

export function Coding() {
  return (
    <section className="shell section" id="coding-activity" tabIndex={-1}>
      <SectionHeading
        title="Coding Activity & Consistency"
        description="Tracking my development journey and problem-solving practice through real GitHub and LeetCode activity."
      />
      <div className="activity-stack">
        <Suspense fallback={<ActivityLoading {...githubCard} />}>
          <GitHub />
        </Suspense>
        <Suspense fallback={<ActivityLoading {...leetCodeCard} />}>
          <LeetCode />
        </Suspense>
        <article className="panel panel-pad topic-panel">
          <h3>Practiced topics</h3>
          <ul className="chips">
            {topics.map((topic) => (
              <li key={topic} className="chip">
                {topic}
              </li>
            ))}
          </ul>
          {otherCodingProfiles.map(
            ({ name, url }) =>
              url && (
                <a
                  key={name}
                  href={url}
                  className="text-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View {name} profile{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ),
          )}
        </article>
      </div>
    </section>
  );
}
