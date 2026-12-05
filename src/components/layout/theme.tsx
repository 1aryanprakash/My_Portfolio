"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

const event = "portfolio-theme-change";
const initial = () => "dark";
const snapshot = () => document.documentElement.dataset.theme ?? "dark";

function subscribe(callback: () => void) {
  window.addEventListener(event, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(event, callback);
    window.removeEventListener("storage", callback);
  };
}

export function ThemeToggle() {
  const light = useSyncExternalStore(subscribe, snapshot, initial) === "light";
  const label = `Switch to ${light ? "dark" : "light"} theme`;

  function toggle() {
    const theme = light ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {}
    window.dispatchEvent(new Event(event));
  }

  return (
    <Button size="icon" aria-label={label} title={label} onClick={toggle}>
      {light ? (
        <Moon aria-hidden="true" size={17} />
      ) : (
        <Sun aria-hidden="true" size={18} />
      )}
    </Button>
  );
}
