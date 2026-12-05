import Image from "next/image";
import { ArrowUpRight, Award } from "lucide-react";
import { achievements } from "@/data/achievements";
import { SectionHeading } from "./section-heading";

export function Achievements() {
  return (
    <section className="shell section" id="achievements">
      <SectionHeading title="Achievements & Certifications" />
      <div className="achievements-grid">
        {achievements.map(
          ({ name, description, date, image, verification }) => (
            <article key={name} className="achievement panel panel-pad">
              <span className="award-icon">
                <Award size={20} aria-hidden="true" />
              </span>
              <h3>{name}</h3>
              <p>
                {description}
                {date && (
                  <>
                    {" "}
                    · <time dateTime={date}>{date}</time>
                  </>
                )}
              </p>
              {image && (
                <div className="achievement-img">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 620px) 90vw, (max-width: 1264px) 32vw, 395px"
                  />
                </div>
              )}
              {verification && (
                <a
                  className="text-link"
                  href={verification}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Verify <span className="sr-only">{name}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </article>
          ),
        )}
      </div>
    </section>
  );
}
