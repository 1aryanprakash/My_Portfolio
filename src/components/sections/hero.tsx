import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import { Reveal } from "@/components/animations/motion";
import { Socials } from "@/components/layout/socials";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/data/portfolio";
import { PortraitTilt } from "./portrait-tilt";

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
      <Reveal kind="hero" className="hero-portrait">
        <PortraitTilt>
          <Image
            src={profile.photo.src}
            alt={profile.photo.alt}
            width={profile.photo.width}
            height={profile.photo.height}
            preload
            sizes="(max-width: 420px) calc(100vw - 36px), (max-width: 620px) 390px, (max-width: 1000px) 37vw, (max-width: 1264px) 36vw, 455px"
            className="hero-portrait-image"
          />
        </PortraitTilt>
      </Reveal>
    </section>
  );
}
