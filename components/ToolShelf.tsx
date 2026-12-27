"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "@/components/Link";

export interface ShelfTool { path: string; name: string; blurb: string; group: string }
/** `shots` are real screenshots of the tools in public/images/tools, best one first: [path of the tool, height at 900 px wide, alt]. */
export interface ShelfGroup { name: string; short: string; tagline: string; shots: [path: string, height: number, alt: string][] }

function Shot({ tool, height, alt, lead }: { tool: ShelfTool; height: number; alt: string; lead: boolean }) {
  return (
    <Link href={tool.path} className={`group block ${lead ? "sm:col-span-2" : ""}`}>
      <div className={`overflow-hidden rounded-md border border-line bg-[#19191d] ${lead ? "" : "aspect-[16/9]"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/images/tools${tool.path.slice(0, -1)}.webp`} alt={alt} width={900} height={height} loading="lazy" decoding="async" className={`block w-full ${lead ? "h-auto" : "h-full object-cover object-left-top"}`} />
      </div>
      <h4 className={`mt-3 font-display font-bold leading-snug underline-offset-4 decoration-signal decoration-[3px] group-hover:underline ${lead ? "text-2xl" : "text-lg"}`}>{tool.name}</h4>
      <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{tool.blurb}</p>
    </Link>
  );
}

/**
 * Every tool on the site, one family at a time: screenshots of the tools at work on the left, the rest as a
 * plain index on the right. All families stay in the HTML (hidden, not removed) so every link is crawlable.
 */
export default function ToolShelf({ tools, groups }: { tools: ShelfTool[]; groups: ShelfGroup[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent) => {
    const n = groups.length;
    const next = e.key === "ArrowRight" ? (active + 1) % n : e.key === "ArrowLeft" ? (active + n - 1) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };
  return (
    <div>
      <div role="tablist" aria-label="Tool families" onKeyDown={onKey} className="grid grid-cols-2 gap-x-6 border-line sm:flex sm:flex-wrap sm:gap-x-7 sm:border-b">
        {groups.map((g, i) => (
          <button
            key={g.name}
            ref={(el) => { tabs.current[i] = el; }}
            id={`shelf-tab-${i}`}
            role="tab"
            aria-selected={active === i}
            aria-controls={`shelf-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={`-mb-px border-b-[3px] py-3 text-left font-semibold transition-colors ${active === i ? "border-signal text-ink" : "border-line text-muted hover:text-ink sm:border-transparent"}`}
          >
            {g.short}
          </button>
        ))}
      </div>

      {groups.map((g, i) => {
        const list = tools.filter((t) => t.group === g.name);
        const shown = g.shots.flatMap(([path, height, alt]) => { const tool = list.find((t) => t.path === path); return tool ? [{ tool, height, alt }] : []; });
        const rest = list.filter((t) => !shown.some((s) => s.tool.path === t.path));
        return (
          <div key={g.name} id={`shelf-panel-${i}`} role="tabpanel" aria-labelledby={`shelf-tab-${i}`} hidden={active !== i} className="mt-8 gap-10 lg:grid-cols-12 lg:gap-12 [&:not([hidden])]:grid">
            <div className="min-w-0 lg:col-span-7">
              <h3 className="text-2xl sm:text-3xl">{g.name}</h3>
              <p className="mt-2 max-w-xl leading-relaxed text-muted">{g.tagline}</p>
              <div className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2">
                {shown.map((s, n) => <Shot key={s.tool.path} {...s} lead={n === 0} />)}
              </div>
            </div>
            {rest.length > 0 && (
              <ul className="min-w-0 divide-y divide-line self-start border-y border-line lg:col-span-5">
                {rest.map((t) => (
                  <li key={t.path}>
                    <Link href={t.path} className="group block py-4">
                      <span className="font-display text-lg font-bold leading-snug underline-offset-4 decoration-signal decoration-[3px] group-hover:underline">{t.name}</span>
                      <span className="mt-0.5 block text-[0.95rem] leading-relaxed text-muted">{t.blurb}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
