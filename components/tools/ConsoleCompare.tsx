"use client";

import Link from "@/components/Link";
import { useDevice } from "@/lib/useDevice";
import { Panel, Badge, Note, Stat, Meter } from "@/components/ui";
import { gpuLabel } from "./DeviceReport";

/** Plain props only, so the full GPU database stays out of the client bundle. */
export interface ConsoleRef {
  name: string;
  shortName: string;
  gpuVendor: string;
  /** GPU architecture family, or null when it isn't one desktop generation. */
  gpuFamily: string | null;
  /** Vendor-stated peak FP32 compute in TFLOPS, or null when none is published. */
  tflops: number | null;
  tflopsSource: string | null;
  /** Slugs of database cards from the same vendor and GPU family as the console. */
  sameFamilySlugs: string[];
}

function fmt(tflops: number) {
  return tflops >= 10 ? tflops.toFixed(1) : tflops.toFixed(2);
}

export default function ConsoleCompare({ target: c }: { target: ConsoleRef }) {
  const d = useDevice();
  if (!d) return <div className="h-40 animate-pulse rounded-xl bg-surface-2" />;
  const m = d.gpuMatch;
  const title = `Your GPU vs the ${c.shortName}`;

  if (!m || !m.gpu.fp32Gflops) {
    return (
      <Panel title={title}>
        <p className="text-sm text-muted">Detected graphics</p>
        <p className="font-mono text-lg font-semibold">{gpuLabel(d)}</p>
        <div className="mt-3">
          <Note>
            {d.gpu.software
              ? "Your browser is using software rendering, so we can't see your graphics card. Turn on hardware acceleration and reload."
              : m
                ? "This card is in our database but has no published compute figure, so there's nothing to compare."
                : `We couldn't match this GPU to our database (it covers desktop NVIDIA, AMD and Intel Arc cards, and some browsers hide the model), so we can't compare it with the ${c.shortName} automatically.`}{" "}
            You can look a card up by hand in the <Link className="underline" href="/gpu/">GPU database</Link>.
          </Note>
        </div>
      </Panel>
    );
  }

  const yours = m.gpu.fp32Gflops / 1000;
  const yourCard = (
    <Link className="underline decoration-line underline-offset-4 hover:text-accent" href={`/gpu/${m.gpu.slug}/`}>
      {m.gpu.vendor} {m.gpu.name}
    </Link>
  );

  if (c.tflops == null) {
    return (
      <Panel title={title}>
        <div className="grid gap-3 sm:grid-cols-2">
          <Stat label="Your GPU" value={yourCard} sub={m.laptopVariant ? "Laptop version detected" : undefined} mono={false} />
          <Stat label="Your FP32 compute" value={`${fmt(yours)} TFLOPS`} sub="Published figure for the desktop card" />
        </div>
        <p className="mt-3 text-sm text-muted">
          There is no agreed, vendor-published compute figure for the {c.name}&apos;s GPU, so we don&apos;t put a number
          next to yours. The spec sheet below sets out what each source says.
        </p>
      </Panel>
    );
  }

  const ratio = yours / c.tflops;
  const sameVendor = m.gpu.vendor === c.gpuVendor;
  const sameFamily = sameVendor && c.sameFamilySlugs.includes(m.gpu.slug);
  const basis = sameFamily
    ? { label: `Same GPU family (${c.gpuFamily})`, tone: "accent" as const }
    : sameVendor
      ? { label: "Same brand, different generation", tone: "neutral" as const }
      : { label: "Different brand: rough guide only", tone: "neutral" as const };
  const max = Math.max(yours, c.tflops);

  return (
    <Panel title={title}>
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Your GPU" value={yourCard} sub={m.laptopVariant ? "Laptop version detected" : undefined} mono={false} />
        <Stat label="Your FP32 compute" value={`${fmt(yours)} TFLOPS`} sub="Published figure for the desktop card" />
        <Stat label={`${c.shortName} GPU compute`} value={`${c.tflops} TFLOPS`} sub={c.tflopsSource ? `Stated by ${c.tflopsSource}` : undefined} />
      </div>
      <div className="mt-4 space-y-2.5">
        <div>
          <div className="mb-1 flex justify-between gap-3 text-xs text-muted"><span>Your GPU</span><span className="font-mono tabular">{fmt(yours)}</span></div>
          <Meter value={yours} max={max} />
        </div>
        <div>
          <div className="mb-1 flex justify-between gap-3 text-xs text-muted"><span>{c.name}</span><span className="font-mono tabular">{c.tflops}</span></div>
          <Meter value={c.tflops} max={max} />
        </div>
      </div>
      <p className="mt-4 text-sm">
        On paper, your card has <span className="font-mono font-semibold tabular">{Math.round(ratio * 100)}%</span> of the{" "}
        {c.shortName}&apos;s stated GPU compute. <Badge tone={basis.tone}>{basis.label}</Badge>
      </p>
      <p className="mt-2 text-xs text-muted">
        {sameFamily
          ? "Both GPUs come from the same architecture family, which is where a FLOPS comparison means the most. It is still peak compute, not a frame rate."
          : sameVendor
            ? "Same brand but a different GPU generation. FLOPS are counted differently between generations (our RDNA 3 figures, for example, count dual-issue FP32), so treat this as a rough guide."
            : "FLOPS don't translate between GPU brands, so treat this as a rough guide and nothing more."}{" "}
        {m.laptopVariant ? "Your browser reports a laptop GPU; laptop chips usually run below the desktop card's published figure. " : ""}
        Games are also tuned for fixed hardware like the {c.shortName}, so the same compute tends to go further there than in a typical PC.
      </p>
    </Panel>
  );
}
