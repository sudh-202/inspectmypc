import AdSlot from "./AdSlot";
import { PageAds } from "./Ads";
import Link from "@/components/Link";
import type { BlenderScore, CompareRow } from "@/lib/cpuData";
import { BrandBadge } from "./Explainers";

/**
 * Presentational pieces shared by the static pair pages (server-rendered) and
 * the interactive compare tool. No hooks and no data imports, so the pair
 * pages ship no database to the browser.
 */

export function CompareTable({ a, b, rows }: { a: { name: string; href: string }; b: { name: string; href: string }; rows: CompareRow[] }) {
  const cell = (v: string | null, on: boolean) => (
    <td className={`break-words px-3 py-2 align-top font-mono tabular ${on ? "bg-accent-soft font-semibold text-accent" : ""}`}>
      {v ?? <span className="font-sans text-muted">Not listed</span>}
      {on && <span className="sr-only"> (higher)</span>}
    </td>
  );
  return (
    <div>
      <div className="overflow-x-auto rounded-xl border border-line bg-surface">
        <table className="w-full min-w-[340px] table-fixed text-sm">
          <colgroup>
            <col className="w-[30%]" />
            <col className="w-[35%]" />
            <col className="w-[35%]" />
          </colgroup>
          <thead className="bg-surface-2 text-left">
            <tr>
              <th scope="col" className="px-3 py-2 font-medium text-muted">Spec</th>
              <th scope="col" className="px-3 py-2 font-semibold"><span className="flex flex-col items-start gap-1.5"><BrandBadge vendor="" name={a.name} /><Link className="hover:text-accent" href={a.href}>{a.name}</Link></span></th>
              <th scope="col" className="px-3 py-2 font-semibold"><span className="flex flex-col items-start gap-1.5"><BrandBadge vendor="" name={b.name} /><Link className="hover:text-accent" href={b.href}>{b.name}</Link></span></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-t border-line">
                <th scope="row" className="px-3 py-2 text-left align-top font-normal text-muted">
                  {r.label}
                  {r.note && <span className="mt-0.5 block text-xs">{r.note}</span>}
                </th>
                {cell(r.a, r.more === "a")}
                {cell(r.b, r.more === "b")}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-muted">
        A highlighted cell is the higher figure, shown only in rows where more is plainly more: core and thread counts,
        cache, memory and the measured Blender score. Clock speed, power and price are never highlighted, because a
        higher or lower number there isn&apos;t simply better. &quot;Not listed&quot; means the source doesn&apos;t give
        that value.
      </p>
    </div>
  );
}

export function BlenderBars({ kind, aName, bName, a, b }: { kind: "cpu" | "gpu"; aName: string; bName: string; a: BlenderScore; b: BlenderScore }) {
  const max = Math.max(a.median, b.median) || 1;
  const bar = (name: string, s: BlenderScore) => (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="min-w-0 truncate font-medium">{name}</span>
        <span className="shrink-0 font-mono tabular">
          {s.median.toLocaleString("en-US")} <span className="text-xs text-muted">({s.n} runs{s.backend ? `, ${s.backend}` : ""})</span>
        </span>
      </div>
      <div className="mt-1 h-3 w-full overflow-hidden rounded-full bg-surface-2">
        <div className="h-full rounded-full bg-accent" style={{ width: `${Math.max(2, (s.median / max) * 100)}%` }} />
      </div>
    </div>
  );
  return (
    <div className="rounded-xl border border-line bg-surface p-4 sm:p-5">
      <h3 className="text-[0.95rem] font-semibold leading-tight">Blender benchmark median, Blender {a.version}</h3>
      <div className="mt-3 space-y-3">
        {bar(aName, a)}
        {bar(bName, b)}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        Median of runs submitted by Blender users to{" "}
        <a className="underline" href="https://opendata.blender.org/">Blender Open Data</a> (CC0). The score is Cycles{" "}
        {kind === "cpu" ? "CPU" : "GPU"}{" "}
        render samples per minute, added up over three test scenes, so higher means faster
        rendering. Both medians come from the same Blender version. It&apos;s a rendering result, not a gaming benchmark
        {kind === "gpu" ? ", and each card is measured on its own vendor's render backend" : ""}.
      </p>
    </div>
  );
}

export function SummaryList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-[0.98rem] leading-relaxed">
      {items.map((s) => (
        <li key={s} className="flex gap-2">
          <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" />
          <span>{s}</span>
        </li>
      ))}
    </ul>
  );
}

/** What the speeds in a summary are and are not. Goes under every list made by cpuCompareSummary or gpuCompareSummary. */
export function SpeedNote({ kind, blender, className = "" }: { kind: "cpu" | "gpu"; blender: boolean; className?: string }) {
  return (
    <p className={`text-sm text-muted ${className}`}>
      The specs come from the table above.{" "}
      {kind === "gpu"
        ? <>The gaming speed is an average and our own estimate, so a single game can differ. <Link className="underline" href="/editorial-policy/#numbers">How we work it out</Link>.</>
        : blender
          ? "The speed difference is measured in 3D rendering only. We have no figure for games."
          : "We have no speed test of both processors, so we don't say which one is faster."}{" "}
      We show no frame rates, because we have not measured any. Before you buy, read a review that tests the games or
      programs you use.
    </p>
  );
}

/** Shared body of the curated /compare/cpu/… and /compare/gpu/… pages. Everything shown is passed in from real data. */
export function PairPageBody(props: {
  kind: "cpu" | "gpu";
  /** Only the featured pairs carry ads (lib/indexTier.ts). */
  ads: boolean;
  a: { name: string; full: string; href: string; blurb: string };
  b: { name: string; full: string; href: string; blurb: string };
  intro: string;
  rows: CompareRow[];
  blender: { a: BlenderScore; b: BlenderScore } | null;
  summary: string[];
  toolHref: string;
  related: { href: string; label: string }[];
  sources: React.ReactNode;
}) {
  const { kind, a, b } = props;
  const noun = kind === "cpu" ? "processor" : "graphics card";
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
      <PageAds allowed={props.ads} />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
        <Link href="/" className="hover:text-ink">Home</Link><span className="mx-2">/</span>
        <Link href="/compare/" className="hover:text-ink">Compare</Link><span className="mx-2">/</span>
        <span className="text-ink">{a.name} vs {b.name}</span>
      </nav>
      <h1 className="text-[2rem] leading-[1.02] sm:text-5xl">{a.name} vs {b.name}</h1>
      <p className="mt-3 max-w-3xl text-lg text-muted">{props.intro}</p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-8">
          <section aria-label="Specification table">
            <CompareTable a={a} b={b} rows={props.rows} />
          </section>

          {props.blender ? (
            <BlenderBars kind={kind} aName={a.name} bName={b.name} a={props.blender.a} b={props.blender.b} />
          ) : (
            <p className="text-sm text-muted">
              No Blender benchmark bars for this pair: Blender Open Data doesn&apos;t have at least five runs of
              each on the same Blender version, and we don&apos;t use other benchmarks instead.
            </p>
          )}

          <section>
            <h2 className="mb-3 text-xl font-semibold">What the numbers say</h2>
            <SummaryList items={props.summary} />
            <SpeedNote kind={kind} blender={!!props.blender} className="mt-3" />
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">Each {noun} on its own</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {[a, b].map((x) => (
                <div key={x.href} className="rounded-xl border border-line bg-surface p-4">
                  <div className="flex items-center gap-3"><BrandBadge vendor="" name={x.full} /><h3 className="font-semibold">{x.full}</h3></div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{x.blurb}</p>
                  <Link href={x.href} className="mt-3 inline-block text-sm text-accent underline">Full {x.name} spec sheet</Link>
                </div>
              ))}
            </div>
          </section>

          <p className="max-w-3xl text-sm leading-relaxed text-muted">{props.sources}</p>
          {props.ads && <AdSlot slot="endOfPage" />}
        </div>

        <aside className="space-y-8 lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-xl border border-line bg-surface p-4">
            <p className="text-sm font-medium">Compare a different pair</p>
            <p className="mt-1 text-sm text-muted">Open these two in the interactive tool, then swap either side for any {noun} in the database.</p>
            <Link href={props.toolHref} className="mt-3 inline-block text-sm text-accent underline">Open in the compare tool</Link>
          </div>
          {props.related.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-medium text-muted">Related comparisons</p>
              <ul className="space-y-1.5 text-sm">
                {props.related.map((r) => (
                  <li key={r.href}><Link className="hover:text-accent" href={r.href}>{r.label}</Link></li>
                ))}
              </ul>
            </div>
          )}
          <Link href={kind === "cpu" ? "/cpu/" : "/gpu/"} className="inline-block text-sm text-accent underline">{kind === "cpu" ? "All CPUs" : "All GPUs"}</Link>
        </aside>
      </div>
    </div>
  );
}
