"use client";

import { useRef, useState, useCallback } from "react";
import Link from "@/components/Link";
import Icon from "@/components/Icon";
import SpotArt, { type SpotName } from "@/components/art/SpotArt";
import Pip from "@/components/art/Pip";

export interface ShelfTool { path: string; name: string; blurb: string; icon: string; group: string }
export interface ShelfGroup { name: string; short: string; tagline: string; art: SpotName | "pip"; tone: "signal" | "ink" | "surface" | "warn" | "ok" | "accent"; icon: string }

const TONES: Record<ShelfGroup["tone"], string> = {
  signal: "bg-signal text-signal-ink",
  ink: "bg-ink text-bg",
  surface: "bg-surface-2 text-ink border border-line",
  warn: "bg-warn-soft text-ink",
  ok: "bg-ok-soft text-ink",
  accent: "bg-accent-soft text-ink",
};

function Carousel({ tools }: { tools: ShelfTool[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [pos, setPos] = useState({ idx: 0, progress: 0 });
  const onScroll = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 16 : 1;
    setPos({ idx: Math.min(tools.length - 1, Math.round(el.scrollLeft / step)), progress: max > 0 ? el.scrollLeft / max : 0 });
  }, [tools.length]);
  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: dir * (first ? first.offsetWidth + 16 : 300), behavior: "smooth" });
  };
  return (
    <div className="min-w-0">
      <ul
        ref={ref}
        onScroll={onScroll}
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Tools"
      >
        {tools.map((t) => (
          <li key={t.path} className="w-[72%] shrink-0 snap-start sm:w-[calc(50%-0.5rem)]">
            <Link href={t.path} className="group flex h-full min-h-[15rem] flex-col rounded-3xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-ink">
              <span className="grid size-14 place-items-center rounded-2xl bg-surface-2 text-accent transition group-hover:bg-signal group-hover:text-signal-ink">
                <Icon name={t.icon} className="size-7" />
              </span>
              <span className="mt-5 block font-display text-xl font-bold leading-snug">{t.name}</span>
              <span className="mt-1.5 block flex-1 text-sm leading-relaxed text-muted">{t.blurb}</span>
              <span className="mt-4 flex items-center gap-2 text-sm font-semibold text-accent">
                Open tool
                <span className="grid size-7 place-items-center rounded-full bg-surface-2 transition group-hover:translate-x-1 group-hover:bg-signal group-hover:text-signal-ink" aria-hidden="true">›</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center gap-4">
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-surface-2" aria-hidden="true">
          <div className="h-full rounded-full bg-ink transition-[margin] duration-150" style={{ width: `${Math.max(12, 100 / Math.max(1, tools.length - 1))}%`, marginLeft: `${pos.progress * (100 - Math.max(12, 100 / Math.max(1, tools.length - 1)))}%` }} />
        </div>
        <span className="font-mono text-xs text-muted" aria-live="polite">{pos.idx + 1} / {tools.length}</span>
        <div className="flex gap-2">
          <button onClick={() => go(-1)} aria-label="Previous tools" className="grid size-10 place-items-center rounded-full border border-line bg-surface text-lg hover:border-ink">‹</button>
          <button onClick={() => go(1)} aria-label="Next tools" className="grid size-10 place-items-center rounded-full border border-line bg-surface text-lg hover:border-ink">›</button>
        </div>
      </div>
    </div>
  );
}

/**
 * Apple-style product browser: a pill switcher picks one family, a tinted stage introduces it,
 * and the tools sit in a swipeable snap carousel. One family on screen at a time, so 50 tools never overwhelm.
 * Every family stays in the HTML (hidden, not removed) so links stay crawlable.
 */
export default function ToolShelf({ tools, groups }: { tools: ShelfTool[]; groups: ShelfGroup[] }) {
  const [active, setActive] = useState(groups[0].name);
  return (
    <div>
      <div role="tablist" aria-label="Tool families" className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center">
        {groups.map((g) => (
          <button
            key={g.name}
            role="tab"
            aria-selected={active === g.name}
            onClick={() => setActive(g.name)}
            className={`flex min-w-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition ${
              active === g.name ? "bg-ink text-bg" : "bg-surface-2 text-muted hover:text-ink"
            }`}
          >
            <Icon name={g.icon} className="size-4 shrink-0" />
            <span className="truncate sm:hidden">{g.short}</span>
            <span className="hidden sm:inline">{g.name}</span>
          </button>
        ))}
      </div>

      {groups.map((g) => {
        const list = tools.filter((t) => t.group === g.name);
        return (
          <div key={g.name} role="tabpanel" hidden={active !== g.name} className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className={`relative flex items-center gap-4 overflow-hidden rounded-[2rem] p-5 sm:p-7 lg:min-h-[18rem] lg:flex-col lg:items-stretch lg:justify-between lg:p-9 ${TONES[g.tone]}`}>
              <div className="relative z-10 min-w-0 flex-1 lg:max-w-[18rem] lg:flex-none">
                <p className="text-xs font-semibold opacity-70 sm:text-sm">{list.length} tools</p>
                <h3 className="mt-1 text-2xl font-extrabold leading-[1.05] sm:text-3xl lg:mt-2 lg:text-4xl">{g.name}</h3>
                <p className="mt-2 text-sm leading-relaxed opacity-80 sm:text-base lg:mt-3">{g.tagline}</p>
              </div>
              <div className="pointer-events-none w-24 shrink-0 sm:w-36 lg:absolute lg:-bottom-4 lg:-right-4 lg:w-64">
                {g.art === "pip" ? <Pip mood="happy" className="w-full lg:w-52" /> : <SpotArt name={g.art} className="w-full" />}
              </div>
            </div>
            <Carousel tools={list} />
          </div>
        );
      })}
    </div>
  );
}
