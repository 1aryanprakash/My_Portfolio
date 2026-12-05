"use client";

import { LazyMotion, domAnimation, m, MotionConfig } from "framer-motion";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

export function Reveal({
  children,
  className,
  kind = "section",
}: {
  children: React.ReactNode;
  className?: string;
  kind?: "hero" | "section" | "card" | "page";
}) {
  if (kind === "hero" || kind === "page") {
    return (
      <m.div
        className={className}
        initial={{ opacity: 0.93, y: kind === "hero" ? 9 : 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24 }}
      >
        {children}
      </m.div>
    );
  }
  return (
    <m.div
      className={className}
      initial={{ y: 5 }}
      whileInView={{ y: 0 }}
      whileHover={kind === "card" ? { y: -3 } : undefined}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </m.div>
  );
}
