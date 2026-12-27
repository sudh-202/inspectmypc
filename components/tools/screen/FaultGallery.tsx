"use client";

import { useState, type ReactNode } from "react";
import Link from "@/components/Link";

const steps = (n: number) => `linear-gradient(90deg,${Array.from({ length: n }, (_, i) => { const v = Math.round((i / (n - 1)) * 255); return `rgb(${v},${v},${v}) ${(i / n) * 100}% ${((i + 1) / n) * 100}%`; }).join(",")})`;
const layer = "absolute inset-0";

/** Each picture is two layers: a healthy screen (.healthy) and the same screen with the fault (.fault). */
const FAULTS: { href: string; name: string; look: string; art: ReactNode }[] = [
  {
    href: "/dead-pixel-test/", name: "Dead pixel", look: "A dot that never changes",
    art: (
      <>
        <span className={`${layer} bg-[#f4f4f4]`} />
        <span className={`fault ${layer}`}>
          <span className="absolute left-[24%] top-[34%] size-1.5 bg-black" />
          <span className="absolute left-[25%] top-[35%] h-px w-[30%] origin-left rotate-[14deg] bg-black/40" />
          <span className="absolute right-[10%] top-[16%] grid aspect-square h-[68%] grid-cols-5 gap-[3px] overflow-hidden rounded-full border-4 border-[#17181c] bg-[#c9cace] p-1">
            {Array.from({ length: 25 }, (_, i) => <span key={i} className={i === 12 ? "bg-black" : "bg-white"} />)}
          </span>
        </span>
      </>
    ),
  },
  {
    href: "/backlight-bleed-test/", name: "Backlight bleed", look: "Glow in the corners on black",
    art: <><span className={`${layer} bg-black`} /><span className={`fault ${layer} bg-[radial-gradient(circle_at_0_0,rgba(190,205,255,0.75),transparent_38%),radial-gradient(circle_at_100%_100%,rgba(255,214,150,0.8),transparent_42%),radial-gradient(ellipse_at_78%_0,rgba(190,205,255,0.4),transparent_26%)]`} /></>,
  },
  {
    href: "/screen-uniformity-test/", name: "Yellow tint", look: "One side warmer or darker",
    art: <><span className={`${layer} bg-[#b9b9b9]`} /><span className={`fault ${layer} bg-[linear-gradient(100deg,transparent_35%,rgba(214,176,70,0.75)),radial-gradient(ellipse_at_22%_78%,rgba(70,70,80,0.5),transparent_38%)]`} /></>,
  },
  {
    href: "/color-banding-test/", name: "Banding", look: "Stripes where a fade should be",
    art: <><span className={`${layer} bg-[linear-gradient(90deg,#000,#fff)]`} /><span className={`fault ${layer}`} style={{ background: steps(11) }} /></>,
  },
  {
    href: "/ghosting-test/", name: "Ghosting", look: "A smear behind anything moving",
    art: (
      <>
        <span className={`${layer} bg-[#6d6f76]`} />
        <span className="ghost-run absolute top-[30%] h-[40%] w-[20%]">
          <span className="fault absolute inset-y-0 right-1/2 w-[260%] bg-[linear-gradient(270deg,rgba(0,0,0,0.75),transparent)]" />
          <span className="absolute inset-0 bg-black" />
        </span>
      </>
    ),
  },
  {
    href: "/burn-in-test/", name: "Burn-in", look: "Old pictures that stay behind",
    art: (
      <>
        <span className={`${layer} bg-[#8a8a8a]`} />
        <span className={`fault ${layer} text-black/30`}>
          <span className="absolute inset-x-0 bottom-0 flex h-[13%] items-center justify-center gap-[2.5%] bg-black/20">{Array.from({ length: 6 }, (_, i) => <span key={i} className="aspect-square h-[55%] rounded-sm bg-black/30" />)}</span>
          <span className="absolute right-[6%] top-[9%] rounded bg-black/15 px-2 font-display text-xl font-extrabold">LIVE</span>
          <span className="absolute left-[6%] top-[11%] h-[7%] w-[34%] rounded bg-black/20" />
        </span>
      </>
    ),
  },
];

export default function FaultGallery() {
  const [bad, setBad] = useState(true);
  return (
    <section data-fault={bad ? "on" : "off"}>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <h2 className="text-3xl sm:text-4xl">Know what you&apos;re looking for</h2>
          <p className="mt-3 text-muted">Six common faults. Flip the switch to see the same screen when it&apos;s healthy.</p>
        </div>
        <div role="group" aria-label="Show" className="inline-flex rounded-xl border border-line bg-surface p-1">
          {([["Faulty", true], ["Healthy", false]] as const).map(([t, v]) => (
            <button key={t} type="button" aria-pressed={bad === v} onClick={() => setBad(v)} className={`rounded-lg px-5 py-2 text-sm font-bold ${bad === v ? (v ? "bg-signal text-signal-ink" : "bg-ink text-bg") : "text-muted hover:text-ink"}`}>{t}</button>
          ))}
        </div>
      </div>
      <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 lg:grid-cols-3">
        {FAULTS.map((f) => (
          <li key={f.href}>
            <Link href={f.href} className="group block">
              <span className="block rounded-md bg-[#08080a] p-1.5 ring-1 ring-line sm:p-2" aria-hidden="true"><span className="relative block aspect-[16/10] overflow-hidden rounded-sm">{f.art}</span></span>
              <span className="mx-auto block h-4 w-[14%] bg-[#2a2b31] sm:h-6" aria-hidden="true" />
              <span className="mx-auto block h-1.5 w-[38%] rounded-t-md bg-[#2a2b31]" aria-hidden="true" />
              <span className="mt-4 block text-center font-display text-lg font-bold leading-tight decoration-signal decoration-[3px] underline-offset-4 group-hover:underline sm:text-xl">{f.name}</span>
              <span className="mt-1 block text-center text-sm text-muted">{f.look}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
