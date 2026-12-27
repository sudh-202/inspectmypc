"use client";

import { useEffect, useState } from "react";
import {
  getUA, getGPU, getScreen, getNetwork, getStorage, getBatteryManager, readBattery, deviceMemory,
  type UAInfo, type GPUInfo, type ScreenInfo, type NetInfo, type StorageInfo, type BatteryInfo,
} from "./detect";
import { matchGpu, type GpuMatch } from "./gpuMatch";

export interface DeviceInfo {
  ua: UAInfo;
  gpu: GPUInfo;
  gpuMatch: GpuMatch | null;
  screen: ScreenInfo;
  net: NetInfo;
  storage: StorageInfo;
  battery: BatteryInfo;
  cores: number | null;
  memory: number | null;
  timezone: string | null;
  languages: string[];
  cookies: boolean;
  doNotTrack: string | null;
  pdfViewer: boolean | null;
}

export function useDevice(): DeviceInfo | null {
  const [info, setInfo] = useState<DeviceInfo | null>(null);
  useEffect(() => {
    let cancelled = false;
    let bm: Awaited<ReturnType<typeof getBatteryManager>> = null;
    const onBattery = () => setInfo((prev) => (prev ? { ...prev, battery: readBattery(bm) } : prev));
    const onResize = () => setInfo((prev) => (prev ? { ...prev, screen: getScreen() } : prev));
    const onNet = () => setInfo((prev) => (prev ? { ...prev, net: getNetwork() } : prev));
    (async () => {
      const [ua, storage, battery] = await Promise.all([getUA(), getStorage(), getBatteryManager()]);
      bm = battery;
      const gpu = getGPU();
      const n = navigator as Navigator & { pdfViewerEnabled?: boolean };
      const data: DeviceInfo = {
        ua,
        gpu,
        gpuMatch: matchGpu(gpu.cleanName ?? gpu.renderer),
        screen: getScreen(),
        net: getNetwork(),
        storage,
        battery: readBattery(battery),
        cores: navigator.hardwareConcurrency || null,
        memory: deviceMemory(),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone ?? null,
        languages: Array.from(navigator.languages ?? [navigator.language]),
        cookies: navigator.cookieEnabled,
        doNotTrack: navigator.doNotTrack ?? null,
        pdfViewer: typeof n.pdfViewerEnabled === "boolean" ? n.pdfViewerEnabled : null,
      };
      if (cancelled) return;
      setInfo(data);
      battery?.addEventListener("levelchange", onBattery);
      battery?.addEventListener("chargingchange", onBattery);
      battery?.addEventListener("chargingtimechange", onBattery);
      battery?.addEventListener("dischargingtimechange", onBattery);
    })();
    window.addEventListener("resize", onResize);
    window.addEventListener("online", onNet);
    window.addEventListener("offline", onNet);
    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
      window.removeEventListener("online", onNet);
      window.removeEventListener("offline", onNet);
      bm?.removeEventListener("levelchange", onBattery);
      bm?.removeEventListener("chargingchange", onBattery);
      bm?.removeEventListener("chargingtimechange", onBattery);
      bm?.removeEventListener("dischargingtimechange", onBattery);
    };
  }, []);
  return info;
}

/* ---------- Scores ---------- */

export interface Scores {
  cpu: number | null;
  ram: number | null;
  gpu: number | null;
  overall: number | null;
  performance: number | null;
  gaming: number | null;
  developer: number | null;
  productivity: number | null;
  gpuBasis: string;
}

function interp(x: number, pts: [number, number][]) {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    if (x <= pts[i][0]) {
      const [x0, y0] = pts[i - 1];
      const [x1, y1] = pts[i];
      return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
    }
  }
  return pts[pts.length - 1][1];
}

function weighted(parts: [number | null, number][]) {
  const have = parts.filter(([v]) => v != null) as [number, number][];
  if (have.length < 2) return null;
  const w = have.reduce((s, [, k]) => s + k, 0);
  return Math.round(have.reduce((s, [v, k]) => s + v * k, 0) / w);
}

export function computeScores(d: DeviceInfo): Scores {
  const cpu = d.cores ? Math.round(interp(d.cores, [[1, 10], [2, 25], [4, 50], [6, 65], [8, 78], [12, 88], [16, 94], [32, 98]])) : null;
  // deviceMemory is rounded, and capped at 8 or 32 GB depending on the browser (see memoryCap).
  const ram = d.memory ? Math.round(interp(d.memory, [[0.25, 5], [0.5, 10], [1, 18], [2, 32], [4, 58], [8, 85], [16, 92], [32, 97]])) : null;
  let gpu: number | null = null;
  let gpuBasis = "not detected";
  if (d.gpuMatch?.gpu.fp32Gflops) {
    const g = d.gpuMatch.gpu.fp32Gflops;
    gpu = Math.round(Math.max(10, Math.min(98, 30 + 25 * (Math.log(g / 500) / Math.log(4)))));
    gpuBasis = `${d.gpuMatch.gpu.name} FP32 throughput (${(g / 1000).toFixed(1)} TFLOPS)`;
  } else if (d.gpu.software) {
    gpu = 5;
    gpuBasis = "software rendering (no hardware acceleration)";
  } else if (d.gpu.cleanName) {
    const n = d.gpu.cleanName.toLowerCase();
    if (/apple m\d (max|ultra)/.test(n)) gpu = 85;
    else if (/apple m\d pro/.test(n)) gpu = 75;
    else if (/apple m\d/.test(n)) gpu = 62;
    else if (/iris xe|radeon\(tm\) 7\d0m|radeon 7\d0m|arc\(tm\) graphics|arc graphics/.test(n)) gpu = 42;
    else if (/intel|uhd|hd graphics|radeon\(tm\) graphics|radeon graphics|vega \d+ graphics/.test(n)) gpu = 30;
    else if (/rtx|radeon rx|arc a|arc b/.test(n)) gpu = 70;
    else if (/gtx|geforce/.test(n)) gpu = 50;
    if (gpu != null) gpuBasis = "GPU family (exact model not in our database)";
  }
  const performance = weighted([[cpu, 40], [ram, 35], [gpu, 25]]);
  const gaming = weighted([[gpu, 55], [ram, 25], [cpu, 20]]);
  const developer = weighted([[cpu, 45], [ram, 45], [gpu, 10]]);
  const productivity = weighted([[ram, 45], [cpu, 45], [gpu, 10]]);
  const all = [performance, gaming, developer, productivity].filter((x) => x != null) as number[];
  const overall = all.length ? Math.round(all.reduce((a, b) => a + b, 0) / all.length) : null;
  return { cpu, ram, gpu, overall, performance, gaming, developer, productivity, gpuBasis };
}

export function scoreTone(s: number | null): "ok" | "warn" | "bad" | "neutral" {
  if (s == null) return "neutral";
  return s >= 70 ? "ok" : s >= 45 ? "warn" : "bad";
}

export function scoreLabel(s: number | null): string {
  if (s == null) return "Not enough data";
  if (s >= 85) return "Excellent";
  if (s >= 70) return "Good";
  if (s >= 55) return "Fair";
  if (s >= 40) return "Basic";
  return "Limited";
}
