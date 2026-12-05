import { experience } from "@/data/experience";
import { Reveal } from "@/components/animations/motion";
import { SectionHeading } from "./section-heading";

export function Experience() {
  return (
    <section className="shell section" id="experience" tabIndex={-1}>
      <SectionHeading title="Experience" />
      <div className="timeline">
        {experience.map((role) => (
          <Reveal key={`${role.company}-${role.period}`}>
            <article className="timeline-entry panel panel-pad">
              <div className="experience-top">
                <div>
                  <h3>{role.position}</h3>
                  <p>{role.company}</p>
                </div>
                <p className="experience-meta">
                  {role.period} · {role.mode}
                </p>
              </div>
              <ul className="experience-list">
                {role.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
