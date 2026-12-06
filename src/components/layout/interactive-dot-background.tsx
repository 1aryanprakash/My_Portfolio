"use client";

import { useEffect, useRef } from "react";

export function InteractiveDotBackground() {
  const background = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = background.current;
    if (!element) return;

    const pointerMedia = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let listeners: AbortController | undefined;
    let frame: number | null = null;
    let x = 0;
    let y = 0;
    let paintedX: number | undefined;
    let paintedY: number | undefined;

    const hide = () => {
      if (frame !== null) {
        cancelAnimationFrame(frame);
        frame = null;
      }
      delete element.dataset.active;
    };

    const track = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        hide();
        return;
      }

      // The background is fixed, so client coordinates stay aligned on scroll.
      x = event.clientX;
      y = event.clientY;
      if (frame !== null) return;

      frame = requestAnimationFrame(() => {
        frame = null;
        if (x !== paintedX || y !== paintedY) {
          element.style.setProperty("--dot-x", `${x}px`);
          element.style.setProperty("--dot-y", `${y}px`);
          paintedX = x;
          paintedY = y;
        }
        if (!element.dataset.active) element.dataset.active = "true";
      });
    };

    function syncTracking() {
      listeners?.abort();
      hide();
      if (!pointerMedia.matches) return;

      listeners = new AbortController();
      const { signal } = listeners;
      window.addEventListener("pointermove", track, { passive: true, signal });
      window.addEventListener(
        "pointerdown",
        (event) => {
          if (event.pointerType === "touch") hide();
        },
        { passive: true, signal },
      );
      window.addEventListener(
        "pointerout",
        (event) => {
          if (event.relatedTarget === null) hide();
        },
        { passive: true, signal },
      );
      window.addEventListener("pointercancel", hide, { passive: true, signal });
      window.addEventListener("blur", hide, { signal });
      document.addEventListener(
        "visibilitychange",
        () => {
          if (document.hidden) hide();
        },
        { signal },
      );
    }

    pointerMedia.addEventListener("change", syncTracking);
    syncTracking();

    return () => {
      pointerMedia.removeEventListener("change", syncTracking);
      listeners?.abort();
      hide();
    };
  }, []);

  return (
    <div
      ref={background}
      className="interactive-dot-background"
      aria-hidden="true"
    />
  );
}
