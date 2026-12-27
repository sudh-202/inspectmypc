"use client";

import Link from "@/components/Link";
import Icon from "@/components/Icon";
import { useDevice } from "@/lib/useDevice";
import { gpuLabel, ramLabel } from "@/components/tools/DeviceReport";

/** What a browser can read, over the clear half of the picture, and what it can't, over the frosted half. */
export default function SeeThrough() {
  const d = useDevice();
  const seen: [string, string, string, string][] = [
    ["box", "Graphics card", d ? gpuLabel(d) : "…", "Usually the real name. Laptops often show the weaker chip."],
    ["cpu", "CPU threads", d ? String(d.cores ?? "Hidden") : "…", "The count, for example 12 on a 6-core chip."],
    ["memory-stick", "Memory", d ? ramLabel(d.memory, d.ua) : "…", "Rounded, and never above 32 GB. Firefox and Safari say nothing."],
    ["monitor", "Screen", d ? `${d.screen.physicalWidth} × ${d.screen.physicalHeight}` : "…", "Resolution, density and colour depth, exactly."],
  ];
  const hidden: [string, string, string][] = [
    ["cpu", "Processor model and clock", "Windows: Settings, System, About"],
    ["thermometer", "Temperatures", "Your maker's own utility, or HWiNFO"],
    ["hard-drive", "Drive size and health", "We only see the space a website may use"],
    ["fingerprint", "TPM and Secure Boot", "Windows: run tpm.msc"],
  ];
  return (
    <div className="stage overflow-hidden rounded-xl">
      <div className="px-5 pt-8 sm:px-10 sm:pt-12">
        <h2 className="max-w-3xl text-3xl sm:text-5xl">What this check can and can&apos;t see</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Your browser answers a few standard questions and frosts over the rest, so websites can&apos;t track you as easily. Where something is hidden, we say so instead of guessing.
        </p>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/home/cansee.webp" alt="A computer board, one half brightly lit, the other half blurred behind frosted glass" width={1600} height={686} loading="lazy" decoding="async" className="mt-6 block aspect-[16/9] w-full object-cover sm:aspect-[21/9]" />
      <div className="grid md:grid-cols-2">
        <div className="px-5 py-7 sm:px-10 sm:py-9">
          <h3 className="text-xl text-accent sm:text-2xl">In plain sight</h3>
          <ul className="mt-5 space-y-5">
            {seen.map(([icon, t, v, note]) => (
              <li key={t} className="flex gap-4">
                <Icon name={icon} className="mt-1 size-6 shrink-0 text-accent" />
                <div className="min-w-0"><p className="text-sm text-muted">{t}</p><p className="break-words font-display text-lg font-bold leading-tight">{v}</p><p className="mt-0.5 text-sm text-muted">{note}</p></div>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t border-line bg-surface px-5 py-7 sm:px-10 sm:py-9 md:border-l md:border-t-0">
          <h3 className="text-xl sm:text-2xl">Behind the glass</h3>
          <ul className="mt-5 space-y-5">
            {hidden.map(([icon, t, where]) => (
              <li key={t} className="flex gap-4">
                <Icon name={icon} className="mt-1 size-6 shrink-0 text-muted" />
                <div className="min-w-0"><p className="font-display text-lg font-bold leading-tight">{t}</p><p className="mt-0.5 text-sm text-muted">{where}</p></div>
              </li>
            ))}
          </ul>
          <Link href="/blog/how-to-check-pc-specs/" className="mt-7 inline-block font-semibold text-accent underline underline-offset-4">How to look these up yourself</Link>
        </div>
      </div>
    </div>
  );
}
