"use client";

import { useState } from "react";
import { Copy } from "lucide-react";
import { Button } from "./button";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email address copied.");
    } catch {
      setStatus(
        "Copy was unavailable. Select the address to copy it manually.",
      );
    }
  }

  return (
    <div className="copy-group">
      <Button onClick={copy}>
        <Copy size={16} aria-hidden="true" /> Copy email
      </Button>
      <p role="status" className="copy-status">
        {status}
      </p>
    </div>
  );
}
