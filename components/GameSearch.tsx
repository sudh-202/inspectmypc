"use client";

import { useRouter } from "next/navigation";
import { useId, useMemo, useState } from "react";

export interface GameOption { slug: string; name: string }

/** Type-ahead for the "can my GPU run it" pages. Pure client filter over a small list passed in by the server. */
export default function GameSearch({ games, className = "", placeholder = "Search a game, e.g. Cyberpunk 2077" }: { games: GameOption[]; className?: string; placeholder?: string }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const listId = useId();
  const matches = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    const starts = games.filter((g) => g.name.toLowerCase().startsWith(t));
    const has = games.filter((g) => !g.name.toLowerCase().startsWith(t) && g.name.toLowerCase().includes(t));
    return [...starts, ...has].slice(0, 6);
  }, [q, games]);
  const go = (g?: GameOption) => {
    const target = g ?? matches[active] ?? matches[0];
    if (target) router.push(`/can-my-gpu-run/${target.slug}/`);
    else router.push("/can-my-gpu-run/");
  };
  return (
    <form
      role="search"
      className={`relative ${className}`}
      onSubmit={(e) => { e.preventDefault(); go(); }}
    >
      <label htmlFor={listId + "-in"} className="sr-only">Search games</label>
      <div className="flex items-center gap-2 rounded-2xl border-2 border-ink bg-surface p-1.5 pl-4 shadow-[4px_4px_0_0_var(--ink)] focus-within:shadow-[4px_4px_0_0_var(--signal)]">
        <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-muted" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        <input
          id={listId + "-in"}
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true); setActive(0); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, matches.length - 1)); }
            if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
            if (e.key === "Escape") setOpen(false);
          }}
          placeholder={placeholder}
          autoComplete="off"
          role="combobox"
          aria-expanded={open && matches.length > 0}
          aria-controls={listId}
          className="min-w-0 flex-1 bg-transparent py-2 text-base outline-none placeholder:text-muted"
        />
        <button type="submit" className="btn-signal rounded-xl px-4 py-2 text-sm font-bold">Can it run?</button>
      </div>
      {open && matches.length > 0 && (
        <ul id={listId} role="listbox" className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-line bg-surface shadow-bench">
          {matches.map((g, i) => (
            <li key={g.slug} role="option" aria-selected={i === active}>
              <button
                type="button"
                onMouseDown={(e) => { e.preventDefault(); go(g); }}
                className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm ${i === active ? "bg-surface-2" : ""}`}
              >
                <span className="font-medium">{g.name}</span>
                <span className="text-xs text-muted">check requirements</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}
