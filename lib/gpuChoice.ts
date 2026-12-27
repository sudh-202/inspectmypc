"use client";

import { useSyncExternalStore } from "react";
import { allGpus, type LiteGpu } from "@/lib/gpuMatch";

/** The graphics card (and RAM) a visitor picked by hand. Kept in this browser only and used on every game page. */
export interface GpuChoice { gpu: LiteGpu; laptop: boolean; ramGB: number | null }

const KEY = "imp-gpu";

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(KEY, cb);
  return () => { window.removeEventListener("storage", cb); window.removeEventListener(KEY, cb); };
}

// If storage is blocked the choice still works until the page is left.
let memory: string | null = null;
function read() {
  try { return localStorage.getItem(KEY) ?? memory; } catch { return memory; }
}

let last: { raw: string | null; value: GpuChoice | null } = { raw: null, value: null };
function snapshot(): GpuChoice | null {
  const raw = read();
  if (raw === last.raw) return last.value;
  let value: GpuChoice | null = null;
  try {
    const d = JSON.parse(raw ?? "null") as { slug?: string; laptop?: boolean; ramGB?: number } | null;
    const gpu = d && allGpus().find((g) => g.slug === d.slug && g.fp32Gflops);
    if (d && gpu) value = { gpu, laptop: d.laptop === true, ramGB: typeof d.ramGB === "number" && d.ramGB > 0 ? d.ramGB : null };
  } catch { /* unreadable: treat as no choice */ }
  last = { raw, value };
  return value;
}

export function useGpuChoice() {
  return useSyncExternalStore(subscribe, snapshot, () => null);
}

export function saveGpuChoice(c: GpuChoice | null) {
  memory = c ? JSON.stringify({ slug: c.gpu.slug, laptop: c.laptop, ramGB: c.ramGB ?? undefined }) : null;
  try {
    if (memory) localStorage.setItem(KEY, memory);
    else localStorage.removeItem(KEY);
  } catch { /* storage blocked */ }
  window.dispatchEvent(new Event(KEY));
}
