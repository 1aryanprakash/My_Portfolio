import Link from "next/link";
import {
  BriefcaseBusiness,
  Code2,
  Compass,
  GraduationCap,
  Layers3,
  Radio,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Reveal } from "@/components/animations/motion";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { platforms } from "@/data/coding";
import { profile } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { SectionHeading } from "./section-heading";

const verifiedCounts = platforms.filter(({ solved }) => solved !== undefined);

export function About() {
  return (
    <section id="about" tabIndex={-1} className="shell section">
      <Reveal>
        <SectionHeading title="About Me" />
        <div className="about-layout">
          <div className="prose-block">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="overview" aria-label="Professional overview">
            <article className="panel">
              <h3 className="overview-title">
                <GraduationCap size={16} /> Education
              </h3>
              <p>
                <a href="#education">{education.school}</a> · {education.period}
              </p>
            </article>
            <article className="panel">
              <h3 className="overview-title">
                <BriefcaseBusiness size={16} /> Experience
              </h3>
              <p>
                <a href="#experience">{experience[0].company}</a> · Full-stack
                internship
              </p>
            </article>
            <article className="panel wide">
              <h3 className="overview-title">
                <Compass size={16} /> Technical interests
              </h3>
              <p>{profile.interests.join(" · ")}</p>
            </article>
            <article className="panel">
              <h3 className="overview-title">
                <Layers3 size={16} /> Featured project
              </h3>
              <p>
                <Link href={`/projects/${projects[0].slug}`}>
                  {projects[0].name}
                </Link>{" "}
                · Shared listening
              </p>
            </article>
            <article className="panel">
              <h3 className="overview-title">
                <Code2 size={16} /> Problem solving
              </h3>
              <p>
                {verifiedCounts.length ? (
                  verifiedCounts
                    .map(({ name, solved }) => `${name} · ${solved} solved`)
                    .join(" / ")
                ) : (
                  <a href="#problem-solving">DSA topics and coding profiles</a>
                )}
              </p>
            </article>
            <article className="panel">
              <h3 className="overview-title">
                <FaGithub size={16} /> GitHub activity
              </h3>
              <p>
                <a href="#github">Public repositories and activity</a>
              </p>
            </article>
            <article className="panel">
              <h3 className="overview-title">
                <Radio size={16} /> Availability
              </h3>
              <p>
                <a href="#contact">Internships and collaborations</a>
              </p>
            </article>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
