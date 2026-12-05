import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { Project } from "@/types/portfolio";
import { buttonVariants } from "@/components/ui/button";

export function ProjectLinks({
  project,
  detail = false,
}: {
  project: Project;
  detail?: boolean;
}) {
  return (
    <>
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({
            size: "small",
            className: "project-action",
          })}
        >
          Live Demo <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
      {project.repository && (
        <a
          href={project.repository}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({
            size: "small",
            className: "project-action",
          })}
        >
          <FaGithub aria-hidden="true" />
          {detail ? "GitHub Repository" : "GitHub"}
          <span className="sr-only"> for {project.name}</span>
        </a>
      )}
    </>
  );
}
