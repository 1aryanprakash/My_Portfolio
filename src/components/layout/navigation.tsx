"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { navigation, profile } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/use-active-section";
import { ThemeToggle } from "./theme";

export function Navigation() {
  const home = usePathname() === "/";
  const active = useActiveSection(home);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open]);

  function renderLinks(mobile = false) {
    return navigation.map(({ id, label }) => (
      <Link
        key={id}
        href={home ? `#${id}` : `/#${id}`}
        aria-current={active === id ? "location" : undefined}
        onClick={() => {
          setOpen(false);
          if (home && mobile) {
            requestAnimationFrame(() =>
              document.getElementById(id)?.focus({ preventScroll: true }),
            );
          }
        }}
      >
        {label}
      </Link>
    ));
  }

  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <Link
          href="/#home"
          className="brand"
          aria-label={`${profile.name}, home`}
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark" aria-hidden="true">
            {profile.monogram}
          </span>
          <span className="brand-name">{profile.name}</span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {renderLinks()}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          {profile.resume && (
            <a
              href={profile.resume}
              download
              className={buttonVariants({
                size: "small",
                className: "nav-resume",
              })}
            >
              <Download size={15} />
              Resume
            </a>
          )}
          <Button
            ref={trigger}
            className="menu-toggle"
            size="icon"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <m.nav
            key="mobile-navigation"
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
          >
            {renderLinks(true)}
            {profile.resume && (
              <a href={profile.resume} download>
                <Download size={16} /> Download Resume
              </a>
            )}
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
