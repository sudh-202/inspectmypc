"use client";

import { useRouter } from "next/navigation";
import { useId, useMemo, useState } from "react";
import { needsFullLoad } from "@/components/Ads";
import Link from "@/components/Link";
import { findGames, gameIndex, type GameOption, type GuideOption, type Hit } from "@/lib/gameIndex";

export type { GameOption, GuideOption };

/**
 * Type-ahead for the "can my GPU run it" pages. Runs in the browser over a small list passed in by the server. Guides
 * for games without a requirements page show up too, from their publishAt on. Finding nothing always says so.
 */
export default function GameSearch({ games, guides = [], className = "", placeholder = "Search a game, e.g. Cyberpunk 2077" }: { games: GameOption[]; guides?: GuideOption[]; className?: string; placeholder?: string }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const id = useId();
  const listId = id + "-list";
  const index = useMemo(() => gameIndex(games, guides), [games, guides]);
  const typed = q.trim();
  const { hits, fuzzy } = useMemo(() => (typed ? findGames(typed, index, 6) : { hits: [] as Hit[], fuzzy: false }), [typed, index]);
  // A guess after a typo is offered, but Enter only follows it once the visitor has moved to it.
  const active = picked ?? (fuzzy ? -1 : 0);
  const none = typed.length > 0 && hits.length === 0;
  const go = (h?: Hit) => {
    const target = h ?? hits[active];
    if (target && needsFullLoad(target.href)) window.location.assign(target.href);
    else if (target) router.push(target.href);
    else if (!typed) router.push("/can-my-gpu-run/");
    else setOpen(true);
  };
  const show = open && typed.length > 0;
  return (
    <form
      role="search"
      className={`relative ${className}`}
      onSubmit={(e) => { e.preventDefault(); go(); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
    >
      <label htmlFor={id + "-in"} className="sr-only">Search games</label>
      <div className="flex items-center gap-2 rounded-2xl border border-line bg-surface p-1.5 pl-3 focus-within:shadow-[4px_4px_0_0_var(--signal)] sm:pl-4">
        <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-muted" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        <input
          id={id + "-in"}
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true); setPicked(null); }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setPicked(Math.min(active + 1, hits.length - 1)); }
            if (e.key === "ArrowUp") { e.preventDefault(); setPicked(Math.max(active - 1, 0)); }
            if (e.key === "Escape") setOpen(false);
          }}
          placeholder={placeholder}
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={show && hits.length > 0}
          aria-controls={listId}
          aria-activedescendant={show && hits[active] ? `${id}-${active}` : undefined}
          className="min-w-0 flex-1 bg-transparent py-2 text-base outline-none placeholder:text-muted"
        />
        <button type="submit" className="btn-signal shrink-0 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-bold sm:px-4">Can it run?</button>
      </div>
      <p role="status" className="sr-only">{!show ? "" : none ? `No match for ${typed} yet` : `${hits.length} ${hits.length === 1 ? "result" : "results"}`}</p>
      {show && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-line bg-surface shadow-bench">
          {(none || fuzzy) && (
            <div className="px-4 py-3 text-sm">
              <p className="break-words font-semibold">No match for &ldquo;{typed}&rdquo; yet{fuzzy ? ". Did you mean:" : ""}</p>
              {none && (
                <p className="mt-1 leading-relaxed text-muted">
                  You can still <Link className="text-accent underline underline-offset-4" href="/blog/can-my-pc-run-this-game/">compare the specs by hand</Link>{" "}or
                  browse{" "}<Link className="text-accent underline underline-offset-4" href="/can-my-gpu-run/">all {games.length} games</Link>.
                </p>
              )}
            </div>
          )}
          <ul id={listId} role="listbox" aria-label="Games">
            {hits.map((h, i) => (
              <li
                key={h.kind + h.slug}
                id={`${id}-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => go(h)}
                onMouseMove={() => { if (i !== active) setPicked(i); }}
                className={`flex cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-sm ${i === active ? "bg-surface-2" : ""}`}
              >
                <span className="min-w-0">
                  <span className="block break-words font-medium">{h.name}</span>
                  {h.sub && <span className="line-clamp-1 text-xs text-muted">{h.sub}</span>}
                </span>
                <span className={`shrink-0 text-xs ${h.kind === "guide" ? "rounded-full bg-accent-soft px-2 py-0.5 font-semibold text-accent" : "text-muted"}`}>{h.kind === "guide" ? "guide" : "requirements"}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </form>
  );
}
