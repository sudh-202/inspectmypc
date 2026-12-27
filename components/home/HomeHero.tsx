"use client";

import type { CSSProperties, ReactNode } from "react";
import Link from "@/components/Link";
import { useDevice } from "@/lib/useDevice";
import { osLabel, ramLabel, gpuLabel } from "@/components/tools/DeviceReport";

interface Pin { key: string; part: string; value: string; href: string; x: number; y: number; side: "left" | "right"; phoneSide?: "right"; phone: boolean }

/**
 * The home banner: an open PC across the whole width, with the visitor's own readings pinned to the matching parts.
 * Pin positions are percentages of the 16:9 picture (public/images/home/hero.webp); .hero-box keeps them on the parts.
 */
export default function HomeHero({ children, stats }: { children: ReactNode; stats: [ReactNode, string][] }) {
  const d = useDevice();
  const gpu = d ? gpuLabel(d).replace(/\((R|TM|C)\)/gi, "").replace(/\s+/g, " ").trim().replace(/^(NVIDIA|AMD) (?=GeForce|Radeon)/, "") : "";
  const pins: Pin[] = d
    ? [
        { key: "cpu", part: "Processor", value: d.cores ? `${d.cores} threads` : "Hidden by your browser", href: "/cpu-benchmark/", x: 63.2, y: 40.7, side: "left", phone: true },
        { key: "ram", part: "Memory", value: ramLabel(d.memory, d.ua), href: "/ram-checker/", x: 71, y: 31, side: "right", phone: true },
        { key: "gpu", part: "Graphics", value: gpu, href: "/gpu-detector/", x: 60, y: 64, side: "left", phoneSide: "right", phone: true },
        { key: "os", part: "System", value: osLabel(d), href: "/check-my-pc/", x: 59, y: 77, side: "left", phoneSide: "right", phone: false },
      ]
    : [];

  return (
    <section id="scan" className="stage relative -mt-[4.75rem] scroll-mt-24 overflow-hidden pt-[4.75rem]">
      <div className="hero-frame relative h-[17rem] max-h-[58svh] min-[360px]:h-[19rem] sm:h-[26rem] xl:absolute xl:inset-0 xl:h-auto xl:max-h-none">
        <div className="hero-box">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/home/hero.webp" alt="An open desktop PC with its processor cooler, memory and graphics card lit in amber" width={2016} height={1134} fetchPriority="high" className="power-on block h-full w-full" />
          {/* The three case fans: a round cut-out of the same picture, turning in place. */}
          {[32.4, 51.7, 71].map((y, i) => (
            <span key={y} className="hero-fan" style={{ top: `${y}%`, backgroundPosition: `${((83.9 - 4.3) / (100 - 8.6)) * 100}% ${((y - 7.64) / (100 - 15.29)) * 100}%`, animationDuration: `${3.2 + i * 0.35}s` }} aria-hidden="true" />
          ))}
          <span className="shade shade-hero hidden xl:block" aria-hidden="true" />
          {pins.map((p, i) => (
            <Link
              key={p.key}
              href={p.href}
              className={`pin group absolute z-10 ${p.phone ? "" : "hidden xl:block"}`}
              style={{ left: `${p.x}%`, top: `${p.y}%`, animationDelay: `${0.5 + i * 0.18}s` }}
            >
              <span className="absolute -left-2 -top-2 size-4 rounded-full border-[3px] border-signal bg-bg transition-transform group-hover:scale-125" aria-hidden="true" />
              <span className={`absolute -top-5 flex items-center ${p.side === "right" ? "left-3" : p.phoneSide ? "max-2xl:left-3 2xl:right-3 2xl:flex-row-reverse" : "right-3 flex-row-reverse"}`}>
                <span className="h-px w-5 shrink-0 bg-signal sm:w-9" aria-hidden="true" />
                <span className={`pin-label block w-max rounded-md bg-bg/85 px-3 py-1.5 leading-tight ring-1 ring-line group-hover:ring-signal ${p.side === "right" ? "pin-label-r" : p.phoneSide ? "pin-label-flip" : ""}`} style={{ "--x": p.x / 100 } as CSSProperties}>
                  <span className="block text-xs text-muted">{p.part}</span>
                  <span className="block font-display text-sm font-bold sm:text-base">{p.value}</span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
      <div className="pointer-events-none relative mx-auto flex max-w-7xl flex-col px-4 sm:px-6 xl:min-h-[43rem] xl:justify-center">
        <div className="pointer-events-auto relative z-20 pb-10 pt-8 max-w-[44rem] xl:max-w-[34rem] xl:py-14">{children}</div>
      </div>
      <div className="relative border-t border-line bg-bg/80">
        <ul className="mx-auto grid max-w-7xl grid-cols-3 gap-y-3 px-4 py-4 sm:grid-cols-6 sm:px-6">
          {stats.map(([n, l]) => (
            <li key={l} className="flex flex-wrap items-baseline gap-x-2"><span className="font-display text-xl font-extrabold sm:text-2xl">{n}</span><span className="text-sm text-muted">{l}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
