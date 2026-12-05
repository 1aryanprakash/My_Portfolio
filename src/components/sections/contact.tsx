import { Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { profile } from "@/data/portfolio";
import { buttonVariants } from "@/components/ui/button";
import { CopyEmail } from "@/components/ui/copy-email";

export function Contact() {
  return (
    <section className="shell section" id="contact" tabIndex={-1}>
      <div className="contact">
        <h2>Let&apos;s Build Something Together</h2>
        <p>{profile.contact}</p>
        <div className="contact-links">
          {profile.email && (
            <>
              <a
                href={`mailto:${profile.email}`}
                className={buttonVariants({ variant: "primary" })}
              >
                <Mail size={16} />
                {profile.email}
              </a>
              <CopyEmail email={profile.email} />
            </>
          )}
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              variant: profile.email ? "outline" : "primary",
            })}
          >
            <FaLinkedinIn aria-hidden="true" /> LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants()}
          >
            <FaGithub aria-hidden="true" /> GitHub
          </a>
          {profile.resume && (
            <a href={profile.resume} download className={buttonVariants()}>
              <Download size={16} /> Resume
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
