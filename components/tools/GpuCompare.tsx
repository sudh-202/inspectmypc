"use client";

import Link from "@/components/Link";
import { useDevice } from "@/lib/useDevice";
import { Panel, Note, Stat } from "@/components/ui";
import type { RefGpu } from "@/lib/gpuVerdict";
import { gpuLabel } from "./DeviceReport";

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
        <Stat label="Your raw speed (FP32)" value={m?.gpu.fp32Gflops ? `${(m.gpu.fp32Gflops / 1000).toFixed(1)} TFLOPS` : "—"} />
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
