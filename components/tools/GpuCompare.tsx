"use client";

import Link from "@/components/Link";
import { useDevice } from "@/lib/useDevice";
import { Panel, Badge, Note, Stat } from "@/components/ui";
import { gpuLabel } from "./DeviceReport";

export interface RefGpu { slug: string; name: string; vendor: string; fp32Gflops: number; memoryGB: number | null }
export interface TierRefs { label: string; refs: RefGpu[]; ramGB: number | null; vramGB: number | null }

type Verdict = "meets" | "borderline" | "below" | "unknown";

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

const V: Record<Verdict, [string, "ok" | "warn" | "bad" | "neutral"]> = {
  meets: ["Meets", "ok"],
  borderline: ["Borderline", "warn"],
  below: ["Below", "bad"],
  unknown: ["Can't compare", "neutral"],
};

export function GameGpuCheck({ game, tiers }: { game: string; tiers: TierRefs[] }) {
  const d = useDevice();
  if (!d) return <div className="h-48 animate-pulse rounded-xl bg-surface-2" />;
  const m = d.gpuMatch;
  if (!m || !m.gpu.fp32Gflops) {
    return (
      <Panel title="Your graphics card">
        <p className="font-mono text-lg font-semibold">{gpuLabel(d)}</p>
        <div className="mt-3">
          <Note>
            {d.gpu.software
              ? "Your browser is using software rendering, so we can't see your graphics card. Turn on hardware acceleration and reload."
              : `We couldn't match this GPU to our database, so we can't compare it automatically with ${game}'s requirements. Compare it with the cards listed below, or look your card up in the GPU database.`}
          </Note>
        </div>
      </Panel>
    );
  }
  const results = tiers.map((t) => ({ t, r: judge(m.gpu.vendor, m.gpu.fp32Gflops!, m.gpu.memoryGB, t) }));
  const mem = d.memory;
  return (
    <Panel title={`Your PC vs ${game}`}>
      <p className="text-sm text-muted">Detected graphics card</p>
      <p className="font-mono text-xl font-semibold">
        <Link className="underline decoration-line underline-offset-4 hover:text-accent" href={`/gpu/${m.gpu.slug}/`}>{m.gpu.vendor} {m.gpu.name}</Link>
        {m.laptopVariant && <span className="ml-2 text-sm font-normal text-muted">(laptop version)</span>}
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {results.map(({ t, r }) => (
          <div key={t.label} className="rounded-xl border border-line bg-bg/60 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="font-medium">{t.label} GPU</p>
              <Badge tone={V[r.verdict][1]}>{V[r.verdict][0]}</Badge>
            </div>
            {r.ref ? (
              <p className="mt-2 text-sm text-muted">
                Compared with {r.ref.vendor} {r.ref.name}: your card has{" "}
                <span className="font-mono text-ink">{Math.round((r.ratio ?? 0) * 100)}%</span> of its FP32 compute
                {r.vramShort ? ` and less video memory (${m.gpu.memoryGB} GB vs ${r.vramNeed} GB)` : ""}.
                {r.cross ? " (Different brand, so treat this as a rough guide.)" : ""}
              </p>
            ) : (
              <p className="mt-2 text-sm text-muted">No listed card from our database to compare with.</p>
            )}
            {t.ramGB != null && (
              <p className="mt-2 text-sm text-muted">
                RAM needed: {t.ramGB} GB.{" "}
                {mem == null ? "Your browser doesn't report RAM." : mem >= 8 && t.ramGB > 8 ? "Browser reports 8 GB or more, so check Task Manager." : mem >= t.ramGB ? "Reported RAM looks fine." : `Browser reports ${mem} GB.`}
              </p>
            )}
          </div>
        ))}
      </div>
      {m.laptopVariant && <p className="mt-3 text-xs text-muted">Laptop GPUs usually run below the desktop card&apos;s published figures, so add some margin.</p>}
      <p className="mt-3 text-xs text-muted">
        GPU comparison uses published single-precision (FP32) compute, which is a reasonable guide within one brand and
        generation range but not a game benchmark. CPU and storage requirements aren&apos;t checked; browsers can&apos;t see them.
      </p>
    </Panel>
  );
}

export function GpuVsYours({ gpu }: { gpu: RefGpu }) {
  const d = useDevice();
  if (!d) return <div className="h-28 animate-pulse rounded-xl bg-surface-2" />;
  const m = d.gpuMatch;
  if (m && m.gpu.slug === gpu.slug)
    return <Note tone="ok">This looks like the graphics card in the device you&apos;re using now{m.laptopVariant ? " (laptop version)" : ""}.</Note>;
  return (
    <Panel title="Compare with your GPU">
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Your GPU" value={m ? `${m.gpu.vendor} ${m.gpu.name}` : gpuLabel(d)} mono={false} />
        <Stat label="Your FP32 compute" value={m?.gpu.fp32Gflops ? `${(m.gpu.fp32Gflops / 1000).toFixed(1)} TFLOPS` : "—"} />
        <Stat
          label={`Relative to ${gpu.name}`}
          value={m?.gpu.fp32Gflops ? `${Math.round((m.gpu.fp32Gflops / gpu.fp32Gflops) * 100)}%` : "—"}
          sub={m && m.gpu.vendor !== gpu.vendor ? "Different brand: rough guide" : undefined}
        />
      </div>
      {!m && <p className="mt-3 text-sm text-muted">Your GPU isn&apos;t in our database (or the browser hides its name), so we can&apos;t compare automatically.</p>}
    </Panel>
  );
}

export function DetectedGpuLink() {
  const d = useDevice();
  if (!d) return <div className="h-14 animate-pulse rounded-xl bg-surface-2" />;
  const m = d.gpuMatch;
  return (
    <Note tone={m ? "accent" : "neutral"}>
      Your browser reports <strong>{gpuLabel(d)}</strong>.{" "}
      {m ? <Link className="underline" href={`/gpu/${m.gpu.slug}/`}>See its specs →</Link> : "It isn't in this database, or the browser hides the exact model."}
    </Note>
  );
}
