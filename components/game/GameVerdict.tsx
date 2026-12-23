"use client";

import type { ReactNode } from "react";
import Link from "@/components/Link";
import { CircleCheck, CircleHelp, CircleX, TriangleAlert, type LucideIcon } from "lucide-react";
import { useDevice, type DeviceInfo } from "@/lib/useDevice";
import type { TierRefs } from "@/components/tools/GpuCompare";

/*
 * The main answer on a "Can I run" page: the visitor's graphics card (read from WebGL in the browser) against the
 * game's minimum and recommended GPUs. Same comparison as GameGpuCheck in components/tools/GpuCompare.tsx
 * (FP32 compute against the weakest listed card from the same brand, VRAM as a tie-breaker), presented as a verdict.
 */

type Verdict = "meets" | "borderline" | "below" | "unknown";
type Tone = "ok" | "warn" | "bad" | "neutral";

function judge(userVendor: string, userFp32: number, userMem: number | null, tier: TierRefs) {
  if (!tier.refs.length) return { verdict: "unknown" as Verdict, ref: null, cross: false, ratio: null };
  const same = tier.refs.filter((r) => r.vendor === userVendor);
  const pool = same.length ? same : tier.refs;
  const ref = pool.reduce((a, b) => (a.fp32Gflops <= b.fp32Gflops ? a : b));
  const ratio = userFp32 / ref.fp32Gflops;
  const vramNeed = tier.vramGB ?? ref.memoryGB;
  const vramShort = vramNeed != null && userMem != null && userMem < vramNeed;
  let verdict: Verdict = ratio >= 1 ? "meets" : ratio >= 0.9 ? "borderline" : "below";
  if (vramShort && verdict === "meets") verdict = "borderline";
  return { verdict, ref, cross: !same.length, ratio, vramShort, vramNeed };
}

const BADGE: Record<Verdict, [string, Tone]> = {
  meets: ["Meets", "ok"],
  borderline: ["Borderline", "warn"],
  below: ["Below", "bad"],
  unknown: ["Can't compare", "neutral"],
};

const TONE_TEXT: Record<Tone, string> = { ok: "text-ok", warn: "text-warn", bad: "text-bad", neutral: "text-muted" };
const TONE_SOFT: Record<Tone, string> = { ok: "bg-ok-soft text-ok", warn: "bg-warn-soft text-warn", bad: "bg-bad-soft text-bad", neutral: "bg-surface-2 text-muted" };
const TONE_FILL: Record<Tone, string> = { ok: "bg-ok", warn: "bg-warn", bad: "bg-bad", neutral: "bg-muted" };
const TONE_ICON: Record<Tone, LucideIcon> = { ok: CircleCheck, warn: TriangleAlert, bad: CircleX, neutral: CircleHelp };

function label(d: DeviceInfo) {
  if (d.gpuMatch) return d.gpuMatch.gpu.vendor + " " + d.gpuMatch.gpu.name + (d.gpuMatch.laptopVariant ? " (laptop)" : "");
  return d.gpu.cleanName ?? (d.gpu.webgl1 ? "Hidden by browser" : "WebGL unavailable");
}

function Shell({ tone, icon, kicker, title, children }: { tone: Tone; icon?: LucideIcon; kicker: ReactNode; title: ReactNode; children?: ReactNode }) {
  const I = icon ?? TONE_ICON[tone];
  return (
    <div className="card-lift rounded-3xl border border-line bg-surface p-5 sm:p-7">
      <div className="flex items-start gap-4">
        <span className={`grid size-12 shrink-0 place-items-center rounded-2xl sm:size-14 ${TONE_SOFT[tone]}`}>
          <I className="size-6 sm:size-7" aria-hidden="true" strokeWidth={2} />
        </span>
        <div className="min-w-0">
          <p className="text-sm text-muted">{kicker}</p>
          <h2 className={`mt-0.5 text-2xl leading-tight sm:text-3xl ${TONE_TEXT[tone]}`}>{title}</h2>
        </div>
      </div>
      {children}
    </div>
  );
}

export default function GameVerdict({ game, tiers }: { game: string; tiers: TierRefs[] }) {
  const d = useDevice();
  if (!d) {
    return (
      <div className="rounded-3xl border border-line bg-surface p-5 sm:p-7" aria-busy="true">
        <div className="flex items-center gap-4">
          <div className="size-12 animate-pulse rounded-2xl bg-surface-2 sm:size-14" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-40 animate-pulse rounded bg-surface-2" />
            <div className="h-6 w-64 max-w-full animate-pulse rounded bg-surface-2" />
          </div>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="h-28 animate-pulse rounded-2xl bg-surface-2" />
          <div className="h-28 animate-pulse rounded-2xl bg-surface-2" />
        </div>
        <p className="sr-only">Checking your graphics card</p>
      </div>
    );
  }

  const m = d.gpuMatch;
  if (!m || !m.gpu.fp32Gflops) {
    return (
      <Shell tone="neutral" kicker={<>Your graphics card: <span className="font-mono text-ink">{label(d)}</span></>} title="We couldn't check this one automatically">
        <p className="mt-4 text-sm leading-relaxed text-muted sm:pl-18">
          {d.gpu.software
            ? "Your browser is using software rendering, so we can't see your graphics card. Turn on hardware acceleration and reload."
            : <>We couldn&apos;t match this GPU to our database, so we can&apos;t compare it automatically with {game}&apos;s requirements. Compare it with the cards listed below, or look your card up in the <Link className="text-accent underline underline-offset-4" href="/gpu/">GPU database</Link>.</>}
        </p>
      </Shell>
    );
  }

  const results = tiers.map((t) => ({ t, r: judge(m.gpu.vendor, m.gpu.fp32Gflops!, m.gpu.memoryGB, t) }));
  const min = results.find((x) => x.t.label === "Minimum")?.r.verdict ?? "unknown";
  const rec = results.find((x) => x.t.label === "Recommended")?.r.verdict;
  const [tone, title]: [Tone, string] =
    rec === "meets" ? ["ok", "Yes, at recommended settings"]
      : min === "meets" ? ["ok", "Yes, at minimum settings"]
        : min === "borderline" ? ["warn", "Borderline, close to the minimum"]
          : min === "below" ? ["bad", "Probably not"]
            : ["neutral", "We can't compare this card"];
  const mem = d.memory;

  return (
    <Shell
      tone={tone}
      kicker={<>Your graphics card vs {game}</>}
      title={title}
    >
      <p className="mt-4 text-sm text-muted sm:pl-18">
        Detected:{" "}
        <Link className="font-mono font-semibold text-ink underline decoration-line underline-offset-4 hover:text-accent" href={`/gpu/${m.gpu.slug}/`}>
          {m.gpu.vendor} {m.gpu.name}
        </Link>
        {m.laptopVariant && <span className="ml-1.5">(laptop version)</span>}
      </p>

      <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
        {results.map(({ t, r }) => {
          const [badge, btone] = BADGE[r.verdict];
          const pct = r.ratio != null ? Math.round(r.ratio * 100) : null;
          return (
            <div key={t.label} className="min-w-0 rounded-2xl bg-surface-2 p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="font-display font-bold">{t.label}</p>
                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${TONE_SOFT[btone]}`}>{badge}</span>
              </div>
              {r.ref && pct != null ? (
                <>
                  {/* Meter: the tick in the middle is the listed card; the bar is your card, capped at 2x. */}
                  <div className="relative mt-3 h-2 rounded-full bg-bg" role="img" aria-label={`Your card has ${pct}% of the ${r.ref.name}'s FP32 compute`}>
                    <div className={`h-full rounded-full ${TONE_FILL[btone]}`} style={{ width: `${Math.min(pct, 200) / 2}%` }} />
                    <div className="absolute -top-1 left-1/2 h-4 w-0.5 -translate-x-1/2 rounded bg-ink/70" />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Compared with {r.ref.vendor} {r.ref.name}: your card has{" "}
                    <span className="font-mono font-semibold text-ink">{pct}%</span> of its FP32 compute
                    {r.vramShort ? ` and less video memory (${m.gpu.memoryGB} GB vs ${r.vramNeed} GB)` : ""}.
                    {r.cross ? " (Different brand, so treat this as a rough guide.)" : ""}
                  </p>
                </>
              ) : (
                <p className="mt-2 text-sm text-muted">No listed card from our database to compare with.</p>
              )}
              {t.ramGB != null && (
                <p className="mt-2 border-t border-line pt-2 text-sm text-muted">
                  RAM needed: <span className="font-mono text-ink">{t.ramGB} GB</span>.{" "}
                  {mem == null ? "Your browser doesn't report RAM." : mem >= 8 && t.ramGB > 8 ? "Browser reports 8 GB or more, so check Task Manager." : mem >= t.ramGB ? "Reported RAM looks fine." : `Browser reports ${mem} GB.`}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {m.laptopVariant && <p className="mt-3 text-xs text-muted">Laptop GPUs usually run below the desktop card&apos;s published figures, so add some margin.</p>}

      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted sm:max-w-xl">
          GPU comparison uses published single-precision (FP32) compute, which is a reasonable guide within one brand and
          generation range but not a game benchmark. CPU and storage requirements aren&apos;t checked; browsers can&apos;t see them.
        </p>
        <Link href="/check-my-pc-performance/" className="btn-signal shrink-0 rounded-xl px-5 py-3 text-center font-bold">
          Test my PC&apos;s performance
        </Link>
      </div>
    </Shell>
  );
}
