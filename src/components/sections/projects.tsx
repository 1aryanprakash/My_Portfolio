import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Reveal } from "@/components/animations/motion";
import { ProjectCover } from "@/components/projects/project-cover";
import { ProjectLinks } from "@/components/projects/project-links";
import { SectionHeading } from "./section-heading";

export function Projects() {
  return (
    <section id="projects" className="shell section projects" tabIndex={-1}>
      <SectionHeading
        label="Selected work"
        title="Featured Projects"
        description="Full-stack applications, backend systems, and the engineering decisions behind them."
      />
      <div className="project-grid">
        {projects.map((project) => (
          <Reveal key={project.slug} kind="card">
            <article className="panel project-card">
              <ProjectCover project={project} />
              <div className="project-body">
                <div className="project-meta">
                  <span className="eyebrow">{project.category}</span>
                  <span className="status">{project.status}</span>
                </div>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                {project.stack.length > 0 && (
                  <ul className="chips" aria-label="Technologies">
                    {project.stack.map((item) => (
                      <li className="chip" key={item}>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                <ul className="project-features">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <div className="project-links">
                  <Link
                    className="text-link"
                    href={`/projects/${project.slug}`}
                    aria-label={`View ${project.name} Case Study`}
                  >
                    View Case Study{" "}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                  <ProjectLinks project={project} />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
