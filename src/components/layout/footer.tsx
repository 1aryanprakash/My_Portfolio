import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { navigation, profile } from "@/data/portfolio";
import { Socials } from "./socials";
import { buttonVariants } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div>
            <Link className="brand" href="/#home">
              <span className="brand-mark" aria-hidden="true">
                {profile.monogram}
              </span>
              {profile.name}
            </Link>
            <p>{profile.title}</p>
          </div>
          <nav aria-label="Footer navigation">
            {navigation
              .filter(({ id }) => id !== "home")
              .map(({ id, label }) => (
                <Link key={id} href={`/#${id}`}>
                  {label}
                </Link>
              ))}
          </nav>
          <Socials />
        </div>
        <div className="footer-bottom">
          <small>
            © {new Date().getUTCFullYear()} {profile.name}
          </small>
          <a
            className={buttonVariants({ variant: "ghost", size: "small" })}
            href="#top"
          >
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
