import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { Coding } from "@/components/sections/coding";
import { GitHub } from "@/components/sections/github";
import { Education } from "@/components/sections/education";
import { Achievements } from "@/components/sections/achievements";
import { Contact } from "@/components/sections/contact";

export const metadata: Metadata = { alternates: { canonical: siteUrl } };

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <Projects />
      <About />
      <Experience />
      <Skills />
      <Coding />
      <GitHub />
      <Education />
      <Achievements />
      <Contact />
    </main>
  );
}
