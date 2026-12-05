"use client";

import { useEffect, useState } from "react";
import { navigation } from "@/data/portfolio";

export function useActiveSection(enabled: boolean) {
  const [section, setSection] = useState<string>("home");

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const update = () => {
      const mark = Math.min(180, window.innerHeight * 0.28);
      const sections = navigation.flatMap(({ id }) => {
        const node = document.getElementById(id);
        return node ? [{ id, top: node.getBoundingClientRect().top }] : [];
      });
      const atBottom =
        Math.ceil(window.scrollY + window.innerHeight) >=
        document.documentElement.scrollHeight - 2;
      const current = sections
        .filter(({ top }) => top <= mark)
        .sort((a, b) => b.top - a.top)[0];
      setSection(atBottom ? "contact" : (current?.id ?? "home"));
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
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
