"use client";

import { useState } from "react";
import Link from "@/components/Link";
import GpuPicker from "@/components/game/GpuPicker";
import { saveGpuChoice, useGpuChoice } from "@/lib/gpuChoice";
import { useDevice } from "@/lib/useDevice";

/** On the game list: which graphics card the game pages will check, and a way to choose another one. */
export default function YourGpu() {
  const d = useDevice();
  const choice = useGpuChoice();
  const [picking, setPicking] = useState(false);
  if (!d) return <div className="h-24 animate-pulse rounded-2xl bg-surface-2" />;
  const found = d.gpuMatch?.gpu.fp32Gflops ? d.gpuMatch.gpu : null;
  const card = choice?.gpu ?? found;
  const handheld = d.ua.deviceType === "Phone" || d.ua.deviceType === "Tablet";
  const reported = d.gpu.cleanName && !d.gpu.masked ? d.gpu.cleanName : null;
  return (
    <div className="rounded-2xl border border-line bg-surface p-4">
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
        <div className="min-w-0 flex-1 basis-60">
          <p className="break-words font-display font-bold">
            {card ? <>{choice ? "Your pick" : "Your card"}: <Link className="underline decoration-line underline-offset-4 hover:text-accent" href={`/gpu/${card.slug}/`}>{card.vendor} {card.name}</Link>{choice?.ramGB ? `, ${choice.ramGB} GB RAM` : ""}</>
              : handheld ? "Which PC do you want to check?" : reported ? <>Your browser reports {reported}</> : "Your browser hides your graphics card"}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            {choice ? "Every game page checks this card. It is remembered in this browser only."
              : found ? "Every game page checks this card. Laptops with two chips often report the weaker one."
                : handheld ? "Pick its graphics card once and every game page checks it."
                  : d.ua.os === "macOS" ? "On a Mac the first question is whether a game has a Mac version: each game page says what Steam lists. To check a Windows PC, pick its card."
                    : "We can't compare that one. Pick your graphics card once and every game page checks it."}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {choice && !picking && <button type="button" onClick={() => saveGpuChoice(null)} className="rounded-xl border border-line px-4 py-2.5 text-sm font-semibold hover:bg-surface-2">Forget it</button>}
          <button type="button" aria-expanded={picking} onClick={() => setPicking(!picking)} className={`rounded-xl px-4 py-2.5 text-sm font-semibold ${card || picking ? "border border-line hover:bg-surface-2" : "btn-signal"}`}>
            {picking ? "Close" : choice ? "Change" : found ? "Pick another card" : "Pick a card"}
          </button>
        </div>
      </div>
      {picking && <div className="mt-4"><GpuPicker current={choice} submit="Use this card" onDone={() => setPicking(false)} /></div>}
    </div>
  );
}
