import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import { profile } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";
import { Architecture } from "@/components/projects/architecture";
import { ProjectCover } from "@/components/projects/project-cover";
import { ProjectLinks } from "@/components/projects/project-links";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject(params);
  const url = siteUrl ? `${siteUrl}/projects/${project.slug}` : undefined;
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: `${project.name} | ${profile.name}`,
      description: project.summary,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: project.name,
      description: project.summary,
    },
  };
}

function DetailList({ items }: { items: string[] }) {
  return (
    <ul className="detail-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  const { about } = project;
  return (
    <main id="main-content" className="shell case-page" tabIndex={-1}>
      <Link className="text-link" href="/#projects">
        <ArrowLeft size={16} aria-hidden="true" /> Back to projects
      </Link>
      <header className="case-header">
        <span className="eyebrow">{project.category}</span>
        <h1>{project.name}</h1>
        <p>{project.summary}</p>
        <ul className="chips" aria-label="Status and technologies">
          <li className="status">{project.status}</li>
          {project.stack.map((item) => (
            <li className="chip" key={item}>
              {item}
            </li>
          ))}
        </ul>
        {(project.demo || project.repository) && (
          <div className="project-links">
            <ProjectLinks project={project} detail />
          </div>
        )}
      </header>
      <ProjectCover project={project} detail />
      <div className="case-body">
        <section className="panel panel-pad">
          <h2>Problem</h2>
          <p>{about.problem}</p>
        </section>
        <section className="panel panel-pad">
          <h2>Solution</h2>
          <p>{about.solution}</p>
        </section>
        {about.implemented && (
          <section className="panel panel-pad case-wide">
            <h2>Implemented in the public source</h2>
            <DetailList items={about.implemented} />
          </section>
        )}
        <section className="panel panel-pad case-wide">
          <h2>Architecture design</h2>
          <Architecture design={about.architecture} />
        </section>
        <section className="panel panel-pad">
          <h2>
            {about.implemented
              ? "Database schema"
              : "Data model considerations"}
          </h2>
          <DetailList items={about.schema} />
        </section>
        <section className="panel panel-pad">
          <h2>{about.apiImplemented ? "API design" : "Proposed API design"}</h2>
          <DetailList items={about.api} />
        </section>
        {[
          ["Technology choices", about.choices],
          ["Engineering challenges", about.challenges],
          ["Technical trade-offs", about.tradeoffs],
          ["Security considerations", about.security],
          ["Scalability considerations", about.scaling],
        ].map(([title, content]) => (
          <section key={title} className="panel panel-pad">
            <h2>{title}</h2>
            <p>{content}</p>
          </section>
        ))}
        <section className="panel panel-pad">
          <h2>Individual contributions</h2>
          {project.role && (
            <p className="mb-3">
              <strong>{project.role}</strong>
            </p>
          )}
          {Array.isArray(about.contributions) ? (
            <DetailList items={about.contributions} />
          ) : (
            <p>{about.contributions}</p>
          )}
        </section>
        {about.limitations.length > 0 && (
          <section className="panel panel-pad">
            <h2>Current limitations</h2>
            <DetailList items={about.limitations} />
          </section>
        )}
        {about.next.length > 0 && (
          <section className="panel panel-pad">
            <h2>Future improvements</h2>
            <DetailList items={about.next} />
          </section>
        )}
        {project.screenshots && project.screenshots.length > 0 && (
          <section className="panel panel-pad case-wide">
            <h2>Application screenshots</h2>
            <div className="case-gallery">
              {project.screenshots.map((asset) => (
                <figure key={asset.src}>
                  <Image
                    src={asset.src}
                    alt={asset.alt}
                    fill
                    sizes="(max-width: 620px) 46vw, 460px"
                  />
                </figure>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
