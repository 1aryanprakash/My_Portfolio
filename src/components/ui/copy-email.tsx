"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "./button";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"copied" | "failed" | null>(null);
  const reset = useRef<number>(0);

  useEffect(() => () => window.clearTimeout(reset.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      window.clearTimeout(reset.current);
      setStatus("copied");
      reset.current = window.setTimeout(() => setStatus(null), 2600);
    } catch {
      window.clearTimeout(reset.current);
      setStatus("failed");
    }
  }

  return (
    <div className="contact-copy">
      <Button
        size="icon"
        aria-label="Copy email address"
        title="Copy email"
        data-copied={status === "copied"}
        onClick={copy}
      >
        {status === "copied" ? (
          <Check size={17} aria-hidden="true" />
        ) : (
          <Copy size={17} aria-hidden="true" />
        )}
      </Button>
      <span
        role="status"
        className="copy-status"
        data-state={status ?? undefined}
      >
        {status === "copied" && "Email copied!"}
        {status === "failed" &&
          "Copy unavailable. Select the address to copy it."}
      </span>
    </div>
  );
}
