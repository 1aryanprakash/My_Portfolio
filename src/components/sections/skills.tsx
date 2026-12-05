import { Reveal } from "@/components/animations/motion";
import { learningGoals, skillGroups } from "@/data/skills";
import { SectionHeading } from "./section-heading";

export function Skills() {
  return (
    <section id="skills" className="shell section" tabIndex={-1}>
      <SectionHeading title="Technical Skills" />
      <div className="skills-grid">
        {skillGroups.map(({ name, icon: CategoryIcon, items }) => (
          <Reveal key={name} kind="card">
            <article className="panel panel-pad">
              <h3>
                <CategoryIcon size={19} aria-hidden="true" />
                {name}
              </h3>
              <ul className="chips">
                {items.map((item) => {
                  const Icon = item.icon;
                  const project = "project" in item && item.project;
                  return (
                    <li
                      className={project ? "chip project-skill" : "chip"}
                      key={item.name}
                    >
                      <Icon size={14} aria-hidden="true" />
                      {item.name}
                      {project && (
                        <span className="sr-only"> (project stack)</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
      <div className="skill-legend">
        <p>
          <strong>Green labels</strong> indicate project technologies.
        </p>
        <p>
          <strong>Currently learning</strong> · {learningGoals.join(", ")}
        </p>
      </div>
    </section>
  );
}
