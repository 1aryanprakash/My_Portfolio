import type { CSSProperties } from "react";
import { Reveal } from "@/components/animations/motion";
import { learningGoals, skillGroups } from "@/data/skills";
import { SectionHeading } from "./section-heading";

export function Skills() {
  return (
    <section id="skills" className="shell section" tabIndex={-1}>
      <SectionHeading title="Technical Skills" />
      <div className="skills-grid">
        {skillGroups.map(({ name, icon: CategoryIcon, items }, index) => (
          <Reveal key={name} index={index}>
            <article className="panel panel-pad">
              <h3>
                <CategoryIcon size={19} aria-hidden="true" />
                {name}
              </h3>
              <ul className="skill-items">
                {items.map(({ name, icon: Icon, color, project }) => (
                  <li
                    className={
                      project ? "skill-tile project-skill" : "skill-tile"
                    }
                    key={name}
                    style={
                      color
                        ? ({ "--skill-color": color } as CSSProperties)
                        : undefined
                    }
                  >
                    <Icon size={20} aria-hidden="true" />
                    <span>
                      {name}
                      {project && (
                        <span className="sr-only"> (used in projects)</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
      <div className="skill-legend">
        <p>
          <strong>Accent borders</strong> mark technologies used in projects.
        </p>
        <p>
          <strong>Currently learning</strong> · {learningGoals.join(", ")}
        </p>
      </div>
    </section>
  );
}
