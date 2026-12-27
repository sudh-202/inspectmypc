"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "@/components/Link";
import { findGpus, PICKABLE } from "@/lib/gpuPick";
import { saveGpuChoice, type GpuChoice } from "@/lib/gpuChoice";
import type { LiteGpu } from "@/lib/gpuMatch";

const RAM = [4, 8, 12, 16, 24, 32, 48, 64];
const FIELD = "w-full min-w-0 rounded-xl border border-line bg-bg px-3 py-2.5 text-base";

/**
 * Choose a graphics card from our database, with RAM as an option. The list sits in the page, not in a pop-up, so it
 * scrolls with a finger and isn't covered by a phone's keyboard; arrows, Enter and Escape work from the search box.
 */
export default function GpuPicker({ current, onDone, submit = "Check this card" }: { current: GpuChoice | null; onDone?: () => void; submit?: string }) {
  const id = useId();
  const [gpu, setGpu] = useState<LiteGpu | null>(current?.gpu ?? null);
  const [q, setQ] = useState("");
  const [laptop, setLaptop] = useState(current?.laptop ?? false);
  const [ram, setRam] = useState(current?.ramGB ? String(current.ramGB) : "");
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const hits = useMemo(() => findGpus(q), [q]);

  useEffect(() => {
    const ul = list.current, li = ul?.children[active] as HTMLElement | undefined;
    if (!ul || !li) return;
    // Scroll the list only, never the page.
    if (li.offsetTop < ul.scrollTop) ul.scrollTop = li.offsetTop;
    else if (li.offsetTop + li.offsetHeight > ul.scrollTop + ul.clientHeight) ul.scrollTop = li.offsetTop + li.offsetHeight - ul.clientHeight;
  }, [active]);

  const choose = (g?: LiteGpu) => {
    if (!g) return;
    setGpu(g);
    setQ("");
    setActive(0);
    requestAnimationFrame(() => button.current?.focus());
  };

  return (
    <form
      className="rounded-2xl border border-line bg-surface p-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (!gpu) return;
        saveGpuChoice({ gpu, laptop, ramGB: ram ? Number(ram) : null });
        onDone?.();
      }}
    >
      {gpu ? (
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <p className="min-w-0 text-sm text-muted">Graphics card <span className="block break-words font-display text-base font-bold text-ink">{gpu.vendor} {gpu.name}</span></p>
          <button type="button" onClick={() => setGpu(null)} className="rounded-lg py-2 text-sm font-semibold text-accent underline underline-offset-4">Choose another</button>
        </div>
      ) : (
        <div>
          <label htmlFor={id + "-q"} className="block text-sm font-semibold">Which graphics card does the PC have?</label>
          <input
            id={id + "-q"}
            value={q}
            onChange={(e) => { setQ(e.target.value); setActive(0); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, hits.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
              if (e.key === "Enter") { e.preventDefault(); choose(hits[active]); }
              if (e.key === "Escape") setQ("");
            }}
            placeholder="Type a model, e.g. 3060 or RX 6600"
            autoComplete="off"
            role="combobox"
            aria-expanded={hits.length > 0}
            aria-controls={id + "-list"}
            aria-activedescendant={hits[active] ? `${id}-${hits[active].slug}` : undefined}
            className={`${FIELD} mt-2`}
          />
          {hits.length > 0 ? (
            <ul ref={list} id={id + "-list"} role="listbox" aria-label="Graphics cards" className="relative mt-2 max-h-56 overflow-y-auto overscroll-contain rounded-xl border border-line bg-bg">
              {hits.map((g, i) => (
                <li
                  key={g.slug}
                  id={`${id}-${g.slug}`}
                  role="option"
                  aria-selected={i === active}
                  onClick={() => choose(g)}
                  className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 border-b border-line px-3 py-2 text-sm last:border-0 hover:bg-surface-2 ${i === active ? "bg-surface-2" : ""}`}
                >
                  <span className="min-w-0 break-words font-medium">{g.name}</span>
                  <span className="shrink-0 text-xs text-muted">{g.vendor}{g.memoryGB ? `, ${g.memoryGB} GB` : ""}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p role="status" className="mt-2 rounded-xl bg-surface-2 px-3 py-2.5 text-sm leading-relaxed text-muted">
              &ldquo;{q.trim()}&rdquo; isn&apos;t in our data. We cover {PICKABLE.length} cards from the GTX 900, RX 400 and Arc
              generations on, with some gaps. Pick a card you know is slower than yours: if that one passes, yours does too.
            </p>
          )}
          <p className="mt-2 text-xs leading-relaxed text-muted">
            Not sure? In Windows press Ctrl + Shift + Esc, open Performance and click GPU. On a laptop with two, take the one that isn&apos;t called Intel or
            AMD Radeon Graphics. More help:{" "}<Link className="underline underline-offset-4" href="/blog/how-to-check-gpu-windows-11/">how to check your GPU</Link>.
          </p>
        </div>
      )}
      <div className="mt-4 flex flex-wrap items-end gap-x-5 gap-y-3 border-t border-line pt-4">
        <label className="block w-full text-sm font-semibold sm:w-44">
          RAM <span className="font-normal text-muted">(optional)</span>
          <select value={ram} onChange={(e) => setRam(e.target.value)} className={`${FIELD} mt-1 font-normal`}>
            <option value="">Not sure</option>
            {RAM.map((r) => <option key={r} value={r}>{r} GB{r === 64 ? " or more" : ""}</option>)}
          </select>
        </label>
        <label className="flex min-h-11 items-center gap-2 text-sm">
          <input type="checkbox" checked={laptop} onChange={(e) => setLaptop(e.target.checked)} className="size-5 accent-[var(--signal)]" />
          It&apos;s a laptop
        </label>
        <button ref={button} type="submit" disabled={!gpu} className="btn-signal w-full rounded-xl px-5 py-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-50 sm:ml-auto sm:w-auto">{submit}</button>
      </div>
    </form>
  );
}
