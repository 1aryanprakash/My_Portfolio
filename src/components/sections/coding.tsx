import { ArrowUpRight } from "lucide-react";
import { Suspense } from "react";
import { connection } from "next/server";
import { leetcode, platforms, topics } from "@/data/coding";
import { Reveal } from "@/components/animations/motion";
import { getLeetCodeActivity } from "@/lib/leetcode";
import { SectionHeading } from "./section-heading";

function Difficulty({
  counts,
}: {
  counts: NonNullable<(typeof platforms)[number]["difficulty"]>;
}) {
  const parts = [
    { label: "Easy", value: counts.easy, className: "easy" },
    { label: "Medium", value: counts.medium, className: "medium" },
    { label: "Hard", value: counts.hard, className: "hard" },
  ];
  const sum = parts.reduce((total, part) => total + part.value, 0);
  return (
    <div>
      {sum > 0 && (
        <div className="difficulty" aria-hidden="true">
          {parts
            .filter(({ value }) => value > 0)
            .map(({ label, value, className }) => (
              <span key={label} className={className} style={{ flex: value }} />
            ))}
        </div>
      )}
      <ul className="difficulty-labels">
        {parts.map(({ label, value }) => (
          <li key={label}>
            {label} {value}
          </li>
        ))}
      </ul>
    </div>
  );
}

async function LeetCodeSummary() {
  await connection();
  const snapshot = await getLeetCodeActivity();
  return (
    <article className="panel panel-pad">
      <h3>LeetCode</h3>
      {snapshot ? (
        <>
          <dl className="metric-list">
            <div>
              <dt>Problems solved</dt>
              <dd>{snapshot.data.solved}</dd>
            </div>
            {snapshot.data.ranking && (
              <div>
                <dt>Global ranking</dt>
                <dd>{snapshot.data.ranking}</dd>
              </div>
            )}
          </dl>
          <Difficulty counts={snapshot.data.difficulty} />
        </>
      ) : (
        <p>Live LeetCode statistics are unavailable.</p>
      )}
      <a
        href={leetcode.url}
        className="text-link"
        target="_blank"
        rel="noopener noreferrer"
      >
        View LeetCode profile <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </article>
  );
}

export function Coding() {
  return (
    <section className="shell section" id="problem-solving" tabIndex={-1}>
      <Reveal>
        <SectionHeading
          label="Data structures & algorithms"
          title="Problem Solving"
          description="Competitive programming profiles and the topics I practice."
        />
        <div className="coding-grid">
          <Suspense
            fallback={
              <div className="panel panel-pad" role="status">
                Loading LeetCode statistics…
              </div>
            }
          >
            <LeetCodeSummary />
          </Suspense>
          {platforms
            .filter(
              (platform) =>
                platform.name !== "LeetCode" &&
                (platform.url ||
                  platform.solved !== undefined ||
                  platform.rating !== undefined ||
                  platform.streak !== undefined ||
                  platform.difficulty),
            )
            .map(
              ({ name, url, solved, difficulty, rating, streak, updated }) => (
                <article className="panel panel-pad" key={name}>
                  <h3>{name}</h3>
                  {(solved !== undefined ||
                    rating !== undefined ||
                    streak !== undefined) && (
                    <dl className="metric-list">
                      {solved !== undefined && (
                        <div>
                          <dt>Problems solved</dt>
                          <dd>{solved}</dd>
                        </div>
                      )}
                      {rating !== undefined && (
                        <div>
                          <dt>Contest rating</dt>
                          <dd>{rating}</dd>
                        </div>
                      )}
                      {streak !== undefined && (
                        <div>
                          <dt>Streak</dt>
                          <dd>{streak} days</dd>
                        </div>
                      )}
                    </dl>
                  )}
                  {difficulty && <Difficulty counts={difficulty} />}
                  {updated && (
                    <p className="timestamp">
                      Updated <time dateTime={updated}>{updated}</time>
                    </p>
                  )}
                  {url && (
                    <a
                      href={url}
                      className="text-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View {name} profile{" "}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </article>
              ),
            )}
        </div>
        <article className="panel panel-pad topic-panel">
          <h3>Practiced topics</h3>
          <ul className="chips">
            {topics.map((topic) => (
              <li key={topic} className="chip">
                {topic}
              </li>
            ))}
          </ul>
        </article>
      </Reveal>
    </section>
  );
}
