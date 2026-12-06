"use client";

import { useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui";

const noopSubscribe = () => () => {};

/** False during server render and hydration, true afterwards. Lets render read `window` safely. */
export function useMounted(): boolean {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

export function Skeleton({ h = 220 }: { h?: number }) {
  return <div className="animate-pulse rounded-xl border border-line bg-surface-2" style={{ height: h }} />;
}

export function CopyTextButton({ text, label = "Copy report" }: { text: () => string; label?: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  return (
    <Button
      variant="secondary"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text());
          setState("done");
        } catch {
          setState("failed");
        }
        setTimeout(() => setState("idle"), 1800);
      }}
    >
      {state === "done" ? "Copied" : state === "failed" ? "Copy blocked" : label}
    </Button>
  );
}

/** Saves text as a .txt file using a temporary object URL. */
export function downloadText(filename: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("timeout")), ms);
    p.then(
      (v) => { clearTimeout(t); resolve(v); },
      (e) => { clearTimeout(t); reject(e); },
    );
  });
}
