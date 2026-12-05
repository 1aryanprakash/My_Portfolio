import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import { Reveal } from "@/components/animations/motion";
import { Socials } from "@/components/layout/socials";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="shell hero" id="home" tabIndex={-1}>
      <Reveal kind="hero" className="hero-copy">
        <p className="availability">
          <span />
          {profile.availability}
        </p>
        <h1>
          Hi, I&apos;m <span>{profile.name}.</span>
        </h1>
        <p className="hero-title">{profile.title}</p>
        <p className="hero-description">{profile.description}</p>
        <div className="hero-actions">
          <a
            className={buttonVariants({ variant: "primary" })}
            href="#projects"
          >
            Explore Projects <ArrowDown size={17} />
          </a>
          {profile.resume && (
            <a
              className={buttonVariants({
                variant: "outline",
                className: "hero-resume",
              })}
              href={profile.resume}
              download
            >
              <Download size={17} aria-hidden="true" /> Download Resume
            </a>
          )}
        </div>
        <Socials includeCoding />
      </Reveal>
      <div className="identity">
        {profile.photo ? (
          <Image
            src={profile.photo.src}
            alt={profile.photo.alt}
            fill
            preload
            sizes="(max-width: 760px) 85vw, 420px"
            className="portrait"
          />
        ) : (
          <div className="identity-art" aria-hidden="true">
            <div className="identity-dots" />
            <div className="identity-ring identity-ring-outer" />
            <div className="identity-ring identity-ring-inner" />
            <div className="identity-axis identity-axis-x" />
            <div className="identity-axis identity-axis-y" />
            <span className="identity-initials">{profile.monogram}</span>
            <i className="identity-point identity-point-first" />
            <i className="identity-point identity-point-last" />
            <i className="identity-corner identity-corner-first" />
            <i className="identity-corner identity-corner-last" />
          </div>
        )}
      </div>
    </section>
  );
}
