import { Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { profile } from "@/data/portfolio";
import { buttonVariants } from "@/components/ui/button";
import { CopyEmail } from "@/components/ui/copy-email";
import { Reveal } from "@/components/animations/motion";

export function Contact() {
  const email = profile.email;
  const domainStart = email?.lastIndexOf("@") ?? -1;

  return (
    <section className="shell section" id="contact" tabIndex={-1}>
      <Reveal className="contact">
        <h2>Let&apos;s Build Something Together</h2>
        <p>{profile.contact}</p>
        <div className="contact-links">
          {email && (
            <div className="contact-email">
              <a
                href={`mailto:${email}`}
                className={buttonVariants({
                  variant: "primary",
                  className: "contact-email-link",
                })}
              >
                <Mail size={16} aria-hidden="true" />
                <span>
                  {email.slice(0, domainStart)}
                  <wbr />
                  {email.slice(domainStart)}
                </span>
              </a>
              <CopyEmail email={email} />
            </div>
          )}
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              variant: email ? "outline" : "primary",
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
      </Reveal>
    </section>
  );
}
