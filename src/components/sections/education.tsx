import { GraduationCap } from "lucide-react";
import { education } from "@/data/education";
import { SectionHeading } from "./section-heading";

export function Education() {
  return (
    <section className="shell section" id="education" tabIndex={-1}>
      <SectionHeading title="Education" />
      <article className="education-card panel panel-pad">
        <span className="edu-icon">
          <GraduationCap size={20} aria-hidden="true" />
        </span>
        <div>
          <h3>
            {education.school}, {education.location}
          </h3>
          <p>{education.degree}</p>
          <ul className="chips" aria-label="Relevant coursework">
            {education.coursework.map((course) => (
              <li className="chip" key={course}>
                {course}
              </li>
            ))}
          </ul>
        </div>
        <dl className="metric-list">
          <div>
            <dt>Batch</dt>
            <dd>{education.period}</dd>
          </div>
          <div>
            <dt>CGPA</dt>
            <dd>{education.cgpa}</dd>
          </div>
        </dl>
      </article>
    </section>
  );
}
