"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

function tiltAngle(position: number) {
  return (Math.min(1, Math.max(0, position)) - 0.5) * 6;
}

export function PortraitTilt({ children }: { children: ReactNode }) {
  const motion = useRef<MediaQueryList | null>(null);
  const frame = useRef<number | null>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    motion.current = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    return () => {
      if (frame.current !== null) {
        cancelAnimationFrame(frame.current);
        frame.current = null;
      }
    };
  }, []);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || !motion.current?.matches) return;

    pointer.current = { x: event.clientX, y: event.clientY };
    if (frame.current !== null) return;

    const element = event.currentTarget;
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      if (!motion.current?.matches) return;

      // Measure the wrapper so tilting the image cannot move the hit area.
      const bounds = element.getBoundingClientRect();
      const { x, y } = pointer.current;
      const pitch = tiltAngle((y - bounds.top) / bounds.height);
      const yaw = tiltAngle((x - bounds.left) / bounds.width);
      element.style.setProperty("--portrait-pitch", `${-pitch}deg`);
      element.style.setProperty("--portrait-yaw", `${yaw}deg`);
    });
  }

  function reset(event: PointerEvent<HTMLDivElement>) {
    if (frame.current !== null) {
      cancelAnimationFrame(frame.current);
      frame.current = null;
    }
    event.currentTarget.style.removeProperty("--portrait-pitch");
    event.currentTarget.style.removeProperty("--portrait-yaw");
  }

  return (
    <div
      className="portrait-tilt"
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <div className="portrait-surface">{children}</div>
    </div>
  );
}
