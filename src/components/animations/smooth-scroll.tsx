"use client";

import Lenis from "lenis";
import { useEffect } from "react";

const scrollKeys = new Set([
  " ",
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
]);

export function SmoothScroll() {
  useEffect(() => {
    const desktop = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let lenis: Lenis | undefined;

    function sync() {
      lenis?.destroy();
      lenis = desktop.matches
        ? new Lenis({
            autoRaf: true,
            lerp: 0.18,
            syncTouch: false,
            stopInertiaOnNavigate: true,
            virtualScroll: ({ event }) => !event.shiftKey,
          })
        : undefined;
    }

    function resetOnAnchor(event: MouseEvent) {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link =
        event.target instanceof Element ? event.target.closest("a") : null;
      if (
        link?.hash &&
        link.origin === location.origin &&
        link.pathname === location.pathname &&
        link.search === location.search &&
        !link.hasAttribute("download") &&
        (!link.target || link.target === "_self")
      ) {
        // Let the browser or Next.js own focus, history and the anchor offset.
        lenis?.reset();
      }
    }

    const reset = () => lenis?.reset();
    function resetOnScrollKey(event: KeyboardEvent) {
      if (
        scrollKeys.has(event.key) &&
        !event.defaultPrevented &&
        lenis?.isScrolling === "smooth"
      ) {
        lenis.reset();
      }
    }
    desktop.addEventListener("change", sync);
    document.addEventListener("click", resetOnAnchor, true);
    window.addEventListener("keydown", resetOnScrollKey);
    window.addEventListener("popstate", reset);
    sync();

    return () => {
      desktop.removeEventListener("change", sync);
      document.removeEventListener("click", resetOnAnchor, true);
      window.removeEventListener("keydown", resetOnScrollKey);
      window.removeEventListener("popstate", reset);
      lenis?.destroy();
    };
  }, []);

  return null;
}
