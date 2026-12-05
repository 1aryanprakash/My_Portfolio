import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main id="main-content" className="shell case-page" tabIndex={-1}>
      <header className="case-header">
        <h1>Page not found</h1>
        <p>Explore the portfolio and its project case studies.</p>
      </header>
      <Link
        className={buttonVariants({ variant: "primary" })}
        href="/#projects"
      >
        See all projects
      </Link>
    </main>
  );
}
