"use client";

import { useSyncExternalStore } from "react";

type Mode = "system" | "light" | "dark";
const KEY = "imp-theme";
const listeners = new Set<() => void>();

function read(): Mode {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : "system";
  } catch {
    return "system";
  }
}

function apply(m: Mode) {
  const el = document.documentElement;
  if (m === "system") delete el.dataset.theme;
  else el.dataset.theme = m;
  try {
    if (m === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, m);
  } catch {}
  listeners.forEach((l) => l());
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => { listeners.delete(cb); };
};

const OPTIONS: { mode: Mode; label: string; icon: React.ReactNode }[] = [
  { mode: "light", label: "Light", icon: <path d="M12 4V2m0 20v-2m8-8h2M2 12h2m13.7-5.7 1.4-1.4M4.9 19.1l1.4-1.4m0-11.4L4.9 4.9m14.2 14.2-1.4-1.4M12 17a5 5 0 100-10 5 5 0 000 10z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /> },
  { mode: "system", label: "Match my device", icon: <path d="M4 5h16v11H4zM9 20h6m-3-4v4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /> },
  { mode: "dark", label: "Dark", icon: <path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /> },
];

/** Three-way switch: light, follow the device, dark. The choice is saved in this browser only. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const mode = useSyncExternalStore(subscribe, read, () => "system" as Mode);
  return (
    <div role="radiogroup" aria-label="Colour theme" className={`inline-flex rounded-full border border-line bg-surface p-0.5 ${className}`}>
      {OPTIONS.map((o) => (
        <button
          key={o.mode}
          type="button"
          role="radio"
          aria-checked={mode === o.mode}
          aria-label={o.label}
          title={o.label}
          onClick={() => apply(o.mode)}
          className={`grid size-7 place-items-center rounded-full transition-colors ${mode === o.mode ? "bg-signal text-signal-ink" : "text-muted hover:text-ink"}`}
        >
          <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">{o.icon}</svg>
        </button>
      ))}
    </div>
  );
}
