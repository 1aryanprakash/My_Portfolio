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
  as = "div",
  index = 0,
}: {
  children: React.ReactNode;
  className?: string;
  kind?: "hero" | "section" | "card" | "page";
  as?: "div" | "header";
  index?: number;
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
  const Element = as === "header" ? m.header : m.div;
  return (
    <Element
      className={className ? `scroll-reveal ${className}` : "scroll-reveal"}
      initial={{ opacity: 0.86, y: 8 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.32,
          delay: (index % 3) * 0.045,
          ease: "easeOut",
        },
      }}
      whileHover={kind === "card" ? { y: -3 } : undefined}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </Element>
  );
}
