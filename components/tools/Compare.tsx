"use client";

import Link from "@/components/Link";
import { useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import cpusLite from "@/data/cpus-lite.json";
import gpusRaw from "@/data/gpus.json";
import { BlenderBars, CompareTable, SummaryList } from "@/components/CompareTable";
import { BrandBadge } from "@/components/Explainers";
import { Badge, Button, Note, Panel } from "@/components/ui";
import {
  CPU_PAIRS, blenderPair, comparePath, cpuBySlug, cpuCompareRows, cpuCompareSummary, gpuCompareRows, gpuCompareSummary, gpuPairs, pairName,
} from "@/lib/cpuData";
import type { Gpu } from "@/lib/gpuData";
import { allGpus } from "@/lib/gpuMatch";
import { useDevice } from "@/lib/useDevice";
import { gpuLabel } from "./DeviceReport";

type Kind = "cpu" | "gpu";
interface State { t: Kind; a: string | null; b: string | null }
interface Item { slug: string; label: string; sub: string; hay: string }

const GPUS = gpusRaw as unknown as Gpu[];
const GPU_BY_SLUG = new Map(GPUS.map((g) => [g.slug, g]));
const GPU_PAIRS = gpuPairs(GPUS);

interface LiteCpu { slug: string; name: string; vendor: string; segment: string; year: number | null; cores: number | null; threads: number | null; aliases: string[] }

// Type-ahead lists come from the small "lite" files; full specs are looked up only for the two picks.
const CPU_ITEMS: Item[] = (cpusLite as LiteCpu[])
  .slice()
  .sort((x, y) => (y.year ?? 0) - (x.year ?? 0))
  .map((c) => ({
    slug: c.slug,
    label: `${c.vendor} ${c.name}`,
    sub: [c.cores != null ? `${c.cores} cores` : null, c.segment === "soc" ? null : c.segment, c.year].filter(Boolean).join(" · "),
    hay: `${c.vendor} ${c.name} ${c.aliases.join(" ")}`.toLowerCase(),
  }));

const GPU_ITEMS: Item[] = allGpus()
  .slice()
  .reverse()
  .map((g) => ({
    slug: g.slug,
    label: `${g.vendor} ${g.name}`,
    sub: g.memoryGB != null ? `${g.memoryGB} GB` : "",
    hay: `${g.vendor} ${g.name} ${g.aliases.join(" ")}`.toLowerCase(),
  }));

// ---------------------------------------------------------------- URL hash state (#t=cpu&a=slug&b=slug)

const EVT = "inspectmypc:compare";

function subscribe(cb: () => void) {
  window.addEventListener("hashchange", cb);
  window.addEventListener(EVT, cb);
  return () => {
    window.removeEventListener("hashchange", cb);
    window.removeEventListener(EVT, cb);
  };
}

function parse(hash: string): State {
  const p = new URLSearchParams(hash.replace(/^#/, ""));
  const t: Kind = p.get("t") === "gpu" ? "gpu" : "cpu";
  const ok = (s: string | null) => (s && (t === "cpu" ? !!cpuBySlug(s) : GPU_BY_SLUG.has(s)) ? s : null);
  return { t, a: ok(p.get("a")), b: ok(p.get("b")) };
}

function write(s: State) {
  const p = new URLSearchParams();
  p.set("t", s.t);
  if (s.a) p.set("a", s.a);
  if (s.b) p.set("b", s.b);
  history.replaceState(null, "", "#" + p.toString());
  window.dispatchEvent(new Event(EVT));
}

// ---------------------------------------------------------------- picker

function Picker({ label, items, value, onChange, placeholder }: { label: string; items: Item[]; value: string | null; onChange: (slug: string | null) => void; placeholder: string }) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const selected = value ? items.find((i) => i.slug === value) : undefined;
  const matches = useMemo(() => {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return items.slice(0, 8);
    const q = tokens.join(" ");
    return items
      .filter((i) => tokens.every((t) => i.hay.includes(t)))
      .map((i, n) => ({ i, n, rank: i.label.toLowerCase().includes(q) ? 0 : i.hay.includes(q) ? 1 : 2 }))
      .sort((x, y) => x.rank - y.rank || x.i.label.length - y.i.label.length || x.n - y.n)
      .slice(0, 10)
      .map((x) => x.i);
  }, [items, query]);
  const choose = (i: Item) => {
    onChange(i.slug);
    setOpen(false);
    input.current?.blur();
  };
  return (
    <div className="relative min-w-0">
      <label htmlFor={id} className="mb-1 block text-xs font-medium text-muted">{label}</label>
      <div className="flex gap-2">
        <input
          ref={input}
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={open && matches[active] ? `${id}-${matches[active].slug}` : undefined}
          autoComplete="off"
          spellCheck={false}
          placeholder={placeholder}
          value={open ? query : (selected?.label ?? "")}
          onFocus={() => {
            setQuery("");
            setActive(0);
            setOpen(true);
          }}
          onBlur={() => setOpen(false)}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((n) => Math.min(n + 1, matches.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((n) => Math.max(n - 1, 0));
            } else if (e.key === "Enter" && open && matches[active]) {
              e.preventDefault();
              choose(matches[active]);
            } else if (e.key === "Escape") {
              setOpen(false);
              input.current?.blur();
            }
          }}
          className="w-full min-w-0 rounded-lg border border-line bg-bg px-3 py-2 text-sm outline-none placeholder:text-muted focus:border-accent"
        />
        {selected && (
          <button type="button" onClick={() => onChange(null)} className="shrink-0 rounded-lg border border-line bg-surface px-3 text-sm text-muted hover:bg-surface-2" aria-label={`Clear ${label}`}>
            Clear
          </button>
        )}
      </div>
      {open && (
        <ul id={`${id}-list`} role="listbox" aria-label={label} className="absolute left-0 right-0 z-20 mt-1 max-h-72 overflow-auto rounded-lg border border-line bg-surface py-1">
          {matches.map((m, n) => (
            <li
              key={m.slug}
              id={`${id}-${m.slug}`}
              role="option"
              aria-selected={n === active}
              onMouseDown={(e) => {
                e.preventDefault();
                choose(m);
              }}
              onMouseEnter={() => setActive(n)}
              className={`flex cursor-pointer flex-col px-3 py-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3 sm:py-1.5 text-sm ${n === active ? "bg-accent-soft text-accent" : ""}`}
            >
              <span className="min-w-0 break-words">{m.label}</span>
              <span className="shrink-0 font-mono text-xs text-muted">{m.sub}</span>
            </li>
          ))}
          {!matches.length && <li className="px-3 py-2 text-sm text-muted">No match in the database. Try the model number on its own, such as 5600X or 4070.</li>}
        </ul>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- tool

function names(kind: Kind, slug: string) {
  if (kind === "cpu") {
    const c = cpuBySlug(slug)!;
    return { name: pairName(c), full: c.fullName, href: `/cpu/${slug}/` };
  }
  const g = GPU_BY_SLUG.get(slug)!;
  return { name: g.name, full: g.fullName, href: `/gpu/${slug}/` };
}

function Result({ kind, a, b }: { kind: Kind; a: string; b: string }) {
  const A = names(kind, a);
  const B = names(kind, b);
  const rows = kind === "cpu" ? cpuCompareRows(cpuBySlug(a)!, cpuBySlug(b)!) : gpuCompareRows(GPU_BY_SLUG.get(a)!, GPU_BY_SLUG.get(b)!);
  const summary = kind === "cpu" ? cpuCompareSummary(cpuBySlug(a)!, cpuBySlug(b)!) : gpuCompareSummary(GPU_BY_SLUG.get(a)!, GPU_BY_SLUG.get(b)!);
  const bl = blenderPair(kind, a, b);
  const page = comparePath(kind, a, b, kind === "cpu" ? CPU_PAIRS : GPU_PAIRS);
  const crossBrand = kind === "gpu" && GPU_BY_SLUG.get(a)!.vendor !== GPU_BY_SLUG.get(b)!.vendor;
  if (a === b) return <Note>You picked the same {kind === "cpu" ? "processor" : "graphics card"} twice. Change one side to see a comparison.</Note>;
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex flex-wrap items-center gap-2 text-xl font-semibold"><BrandBadge vendor="" name={A.name} small />{A.name}<span className="rounded-full bg-signal px-2 text-xs font-bold text-signal-ink">VS</span><BrandBadge vendor="" name={B.name} small />{B.name}</h2>
        {page.startsWith(`/compare/${kind}/`) && <Link href={page} className="text-sm text-accent underline">Open this comparison as a page</Link>}
      </div>
      <CompareTable a={A} b={B} rows={rows} />
      {crossBrand && (
        <Note>
          These cards come from different brands. Memory and power compare directly. FP32 compute doesn&apos;t,
          because each architecture turns it into frames differently, and the Blender result is measured on each
          brand&apos;s own render backend.
        </Note>
      )}
      {bl ? (
        <BlenderBars kind={kind} aName={A.name} bName={B.name} a={bl.a} b={bl.b} />
      ) : (
        <p className="text-sm text-muted">
          No Blender benchmark bars here: Blender Open Data doesn&apos;t have enough runs for both on the same Blender
          version, and we don&apos;t substitute other benchmarks.
        </p>
      )}
      {summary.length > 0 && (
        <Panel title="What the numbers say">
          <SummaryList items={summary} />
          <p className="mt-3 text-xs text-muted">
            Written from the spec fields above. There are no game frame rates here because we have no licensed, measured
            data for them.
          </p>
        </Panel>
      )}
    </div>
  );
}

/** One corner of the ring: the picked chip under its maker's logo, or an empty place. */
function Slot({ kind, slug }: { kind: Kind; slug: string | null }) {
  const n = slug ? names(kind, slug) : null;
  return (
    <div className={`grid min-h-36 min-w-0 place-content-center justify-items-center gap-3 rounded-xl px-2 py-3 text-center sm:min-h-44 ${n ? "bg-surface-2" : "border-2 border-dashed border-line"}`}>
      {n ? (
        <>
          <BrandBadge vendor="" name={n.full} className="!h-16 !w-28 !p-2.5 sm:!h-20 sm:!w-36" />
          <span className="break-words font-display text-base font-extrabold leading-tight sm:text-xl">{n.name}</span>
        </>
      ) : (
        <span className="text-sm text-muted">Pick a {kind === "cpu" ? "processor" : "card"}</span>
      )}
    </div>
  );
}

export default function Compare() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => "");
  const st = useMemo(() => parse(hash), [hash]);
  const kept = useRef<Record<Kind, { a: string | null; b: string | null }>>({ cpu: { a: null, b: null }, gpu: { a: null, b: null } });
  const d = useDevice();
  const m = d?.gpuMatch ?? null;
  const items = st.t === "cpu" ? CPU_ITEMS : GPU_ITEMS;
  const popular = (st.t === "cpu" ? CPU_PAIRS : GPU_PAIRS).slice(0, 6);

  const switchTo = (t: Kind) => {
    if (t === st.t) return;
    kept.current[st.t] = { a: st.a, b: st.b };
    write({ t, ...kept.current[t] });
  };
  const fillDeviceGpu = () => {
    if (!m) return;
    // Fill the first empty side; if both are taken, replace the first.
    if (st.a && !st.b && st.a !== m.gpu.slug) write({ ...st, b: m.gpu.slug });
    else write({ ...st, a: m.gpu.slug });
  };

  return (
    <div className="space-y-6">
      <Panel>
        <div role="tablist" aria-label="What to compare" className="mb-4 inline-flex rounded-full border border-line bg-bg p-1">
          {(["cpu", "gpu"] as Kind[]).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={st.t === t}
              onClick={() => switchTo(t)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${st.t === t ? "bg-accent text-on-accent" : "text-muted hover:text-ink"}`}
            >
              {t === "cpu" ? "Processors" : "Graphics cards"}
            </button>
          ))}
        </div>
        <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 sm:gap-6" aria-hidden="true">
          <Slot kind={st.t} slug={st.a} />
          <span className="grid size-11 place-items-center rounded-full bg-signal font-display text-sm font-extrabold text-signal-ink sm:size-14 sm:text-lg">VS</span>
          <Slot kind={st.t} slug={st.b} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-x-[6.5rem]">
          <Picker
            key={`${st.t}-a`}
            label={st.t === "cpu" ? "First processor" : "First graphics card"}
            items={items}
            value={st.a}
            onChange={(a) => write({ ...st, a })}
            placeholder={st.t === "cpu" ? "Type a model, e.g. 5600X" : "Type a model, e.g. RTX 3060"}
          />
          <Picker
            key={`${st.t}-b`}
            label={st.t === "cpu" ? "Second processor" : "Second graphics card"}
            items={items}
            value={st.b}
            onChange={(b) => write({ ...st, b })}
            placeholder={st.t === "cpu" ? "Type a model, e.g. i5-12400F" : "Type a model, e.g. RX 6600"}
          />
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button variant="secondary" disabled={!st.a && !st.b} onClick={() => write({ ...st, a: st.b, b: st.a })}>Swap sides</Button>
          {st.t === "gpu" && <Button variant="secondary" disabled={!m} onClick={fillDeviceGpu}>Use this device&apos;s GPU</Button>}
          {st.t === "gpu" && d && (
            <p className="min-w-0 text-sm text-muted">
              {m ? (
                <>
                  Detected: <span className="text-ink">{m.gpu.vendor} {m.gpu.name}</span>
                  {m.laptopVariant && <> <Badge tone="warn">laptop version</Badge></>}
                </>
              ) : d.gpu.software ? (
                "Your browser is using software rendering, so it can't see your graphics card."
              ) : (
                <>Your browser reports {gpuLabel(d)}, which isn&apos;t in the database. Pick a card by name instead.</>
              )}
            </p>
          )}
        </div>
        {st.t === "gpu" && m?.laptopVariant && (
          <p className="mt-2 text-xs text-muted">The database lists the desktop card. Laptop versions usually run below those published figures.</p>
        )}
        {st.t === "cpu" && (
          <p className="mt-3 text-sm text-muted">
            There&apos;s no auto-detect for processors: browsers report how many threads you have, but not the CPU model.
            Find yours in Task Manager under Performance, then CPU (Windows), or in About This Mac, and pick it by name.
          </p>
        )}
      </Panel>

      {st.a && st.b ? (
        <Result kind={st.t} a={st.a} b={st.b} />
      ) : (
        <Panel title={st.a || st.b ? "Pick the other side" : "Pick two to compare"}>
          <p className="text-sm text-muted">
            Choose two {st.t === "cpu" ? "processors" : "graphics cards"} above, or start from a common matchup:
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((p) => {
              const A = names(st.t, p.a), B = names(st.t, p.b);
              return (
                <button key={p.slug} type="button" onClick={() => write({ t: st.t, a: p.a, b: p.b })} className="flex items-center gap-2.5 rounded-xl border border-line bg-bg px-3 py-3 text-left text-sm font-semibold leading-tight hover:border-signal">
                  <BrandBadge vendor="" name={A.full} small />
                  <span className="min-w-0 flex-1 text-center">{A.name} <span className="font-normal text-muted">vs</span> {B.name}</span>
                  <BrandBadge vendor="" name={B.full} small />
                </button>
              );
            })}
          </div>
        </Panel>
      )}
    </div>
  );
}
