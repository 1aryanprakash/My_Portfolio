import Image from "next/image";
import {
  AudioWaveform,
  CalendarDays,
  Link2,
  Route,
  Ticket,
} from "lucide-react";
import type { Project } from "@/types/portfolio";

const coverIcons = {
  audio: AudioWaveform,
  booking: Ticket,
  freight: Route,
  links: Link2,
  salon: CalendarDays,
};

export function ProjectCover({
  project,
  detail = false,
}: {
  project: Project;
  detail?: boolean;
}) {
  const asset = project.screenshots?.[0] ?? project.cover;
  const Icon = coverIcons[project.artwork];

  return (
    <div
      className={`project-cover project-cover-${project.artwork}`}
      aria-hidden={asset ? undefined : true}
    >
      {asset ? (
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          className={
            project.screenshots?.length ? "project-screenshot" : undefined
          }
          sizes={
            detail
              ? "(max-width: 1050px) 90vw, 1000px"
              : "(max-width: 620px) 90vw, (max-width: 1200px) 46vw, 580px"
          }
        />
      ) : (
        <div className="project-cover-inner">
          <Icon strokeWidth={1.25} />
        </div>
      )}
    </div>
  );
}
