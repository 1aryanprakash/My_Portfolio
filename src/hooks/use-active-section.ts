"use client";

import { useEffect, useRef, useState } from "react";
import { navigation } from "@/data/portfolio";

export function useActiveSection(enabled: boolean) {
  const [section, setSection] = useState<string>("home");
  const active = useRef("home");

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const mark = Math.min(180, window.innerHeight * 0.28);
      const atBottom =
        Math.ceil(window.scrollY + window.innerHeight) >=
        document.documentElement.scrollHeight - 2;
      let closest = -Infinity;
      let next = atBottom ? "contact" : "home";
      if (!atBottom) {
        for (const { id } of navigation) {
          const top = document.getElementById(id)?.getBoundingClientRect().top;
          if (top !== undefined && top <= mark && top > closest) {
            closest = top;
            next = id;
          }
        }
      }
      if (next !== active.current) {
        active.current = next;
        setSection(next);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [enabled]);

  return enabled ? section : "projects";
}
