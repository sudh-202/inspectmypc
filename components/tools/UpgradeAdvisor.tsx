"use client";

import { useState } from "react";
import Link from "@/components/Link";
import { useDevice } from "@/lib/useDevice";
import { classifyGpu } from "@/lib/detect";
import { Panel, Badge, Note, Stat } from "@/components/ui";
import { gpuLabel, ramLabel } from "./DeviceReport";
import { memoryCap } from "@/lib/detect";

type Goal = "everyday" | "gaming" | "creative" | "coding";
type Form = "desktop" | "laptop";
type Drive = "hdd" | "sata" | "nvme" | "unknown";

const GOALS: [Goal, string][] = [["everyday", "Web, office and video calls"], ["gaming", "Gaming"], ["creative", "Photo, video or 3D work"], ["coding", "Programming and virtual machines"]];
const RAM_OPTIONS = [4, 8, 12, 16, 24, 32, 64];
/** RAM we treat as comfortable for each use. A rule of thumb, shown to the reader, not a measurement. */
const RAM_TARGET: Record<Goal, number> = { everyday: 8, gaming: 16, creative: 32, coding: 16 };

interface Advice { part: string; priority: "First" | "Next" | "Later" | "Fine as is"; why: string; how: React.ReactNode; rank: number }

function Select<T extends string | number>({ label, value, onChange, options }: { label: string; value: T; onChange: (v: T) => void; options: [T, string][] }) {
  return (
    <label className="block text-sm">
      <span className="text-muted">{label}</span>
      <select
        value={String(value)}
        onChange={(e) => onChange((typeof value === "number" ? Number(e.target.value) : e.target.value) as T)}
        className="mt-1 block w-full rounded-lg border border-line bg-surface px-3 py-2 text-ink"
      >
        {options.map(([v, l]) => <option key={String(v)} value={String(v)}>{l}</option>)}
      </select>
    </label>
  );
}

export default function UpgradeAdvisor() {
  const d = useDevice();
  const [goal, setGoal] = useState<Goal>("gaming");
  const [form, setForm] = useState<Form | null>(null);
  const [ram, setRam] = useState<number | null>(null);
  const [drive, setDrive] = useState<Drive>("unknown");
  if (!d) return <div className="h-72 animate-pulse rounded-xl bg-surface-2" />;

  const guessLaptop = d.battery.supported && d.battery.level != null && !(d.battery.charging && d.battery.level === 1);
  const f: Form = form ?? (guessLaptop ? "laptop" : "desktop");
  const browserRam = d.memory;
  const seenRam = browserRam != null && (browserRam < memoryCap() || browserRam > 8) ? browserRam : null;
  const r = ram ?? (seenRam != null ? Math.max(4, seenRam) : 8);
  const threads = d.cores ?? 0;
  const cls = classifyGpu(d.gpu.cleanName ?? d.gpu.renderer);
  const fp32 = d.gpuMatch?.gpu.fp32Gflops ?? null;
  const vram = d.gpuMatch?.gpu.memoryGB ?? null;
  const target = RAM_TARGET[goal];
  const out: Advice[] = [];

  // Storage: a hard disk is the biggest everyday slowdown whatever the goal.
  if (drive === "hdd")
    out.push({ part: "Storage", priority: "First", rank: 100, why: "Windows and apps still load from a spinning hard disk. Moving the system to an SSD shortens boot, app launch and update times more than any other single change.", how: <>Fit a SATA or NVMe SSD and clone or reinstall Windows onto it. Afterwards, measure it with the <Link className="underline" href="/storage-speed-test/">disk speed test</Link>.</> });
  else if (drive === "unknown")
    out.push({ part: "Storage", priority: "Next", rank: 45, why: "Browsers can't see what kind of drive you have. If it's a hard disk, that is likely your biggest slowdown.", how: <>On Windows open Task Manager, Performance, Disk: it says SSD or HDD under the name. Then pick the answer above.</> });
  else out.push({ part: "Storage", priority: "Fine as is", rank: 0, why: drive === "nvme" ? "An NVMe SSD is already the fast option. More capacity only helps if you're running out of space." : "A SATA SSD is quick enough that moving to NVMe changes little in everyday use or game frame rates.", how: <>Keep at least 10 to 15 percent free so the drive stays fast.</> });

  // RAM
  const ramKnown = ram != null || seenRam != null;
  if (!ramKnown)
    out.push({ part: "Memory (RAM)", priority: "Next", rank: 50, why: "Your browser doesn't say whether you have 8, 16 or 32 GB.", how: <>Pick your installed RAM in the form. On Windows it&apos;s in Task Manager, Performance, Memory; on a Mac, in About This Mac.</> });
  else if (r < target) {
    const big = r <= target / 2;
    out.push({ part: "Memory (RAM)", priority: big ? "First" : "Next", rank: big ? 90 : 60, why: `You have ${r} GB and ${target} GB is a comfortable amount for ${GOALS.find((g) => g[0] === goal)![1].toLowerCase()}. When RAM runs out, the system swaps to disk and everything stutters.`, how: f === "laptop" ? <>Check whether your laptop has a free slot or soldered memory before buying: <Link className="underline" href="/blog/what-ram-do-i-have/">how to check your RAM and slots</Link>. If it&apos;s soldered, RAM can&apos;t be upgraded.</> : <>Add a matching pair of sticks so they run in dual channel. Check type and speed first with <Link className="underline" href="/blog/what-ram-do-i-have/">What RAM do I have</Link>.</> });
  } else out.push({ part: "Memory (RAM)", priority: "Fine as is", rank: 0, why: `${r} GB meets the ${target} GB we use as a comfortable amount for this kind of work.`, how: <>Measure how fast it is with the <Link className="underline" href="/ram-benchmark/">RAM speed test</Link>.</> });

  // GPU
  if (goal === "gaming" || goal === "creative") {
    if (cls === "software")
      out.push({ part: "Graphics", priority: "First", rank: 95, why: "The browser is using software rendering, so we can't see your graphics card. Either hardware acceleration is off or the graphics driver is missing.", how: <>Turn on hardware acceleration in your browser settings and install the GPU driver, then reload.</> });
    else if (cls === "integrated")
      out.push({ part: "Graphics", priority: f === "desktop" ? "First" : "Later", rank: f === "desktop" ? 85 : 30, why: `The browser is running on integrated graphics (${gpuLabel(d)}). That handles video and light games but is the limit for modern 3D games and GPU-accelerated editing.`, how: f === "desktop" ? <>A dedicated graphics card is the upgrade that changes game performance most. Check your power supply and case clearance first, and compare candidates in the <Link className="underline" href="/gpu/">GPU database</Link>.</> : <>Laptop graphics can&apos;t be swapped. If your laptop also has a dedicated GPU, make the browser and games use it (the <Link className="underline" href="/gpu-detector/">GPU detector</Link> explains how). Otherwise this is a reason to plan a new machine, not a part.</> });
    else if (fp32 != null && (fp32 < 4000 || (vram != null && vram < 6)))
      out.push({ part: "Graphics", priority: f === "desktop" ? "Next" : "Later", rank: f === "desktop" ? 70 : 25, why: `${gpuLabel(d)} is an older or entry-level card${vram != null ? ` with ${vram} GB of video memory` : ""}. Newer games list more than that for their recommended settings.`, how: <>See which games it still meets on <Link className="underline" href="/can-my-gpu-run/">Can my GPU run it?</Link> and measure it with the <Link className="underline" href="/gpu-benchmark/">GPU benchmark</Link> before spending.</> });
    else if (cls === "discrete" || cls === "apple")
      out.push({ part: "Graphics", priority: "Fine as is", rank: 0, why: `${gpuLabel(d)} isn't the obvious weak point from what the browser can see.`, how: <>Confirm with the <Link className="underline" href="/gpu-benchmark/">GPU benchmark</Link>.</> });
    else out.push({ part: "Graphics", priority: "Later", rank: 20, why: "The browser hides or doesn't recognise your graphics card, so we can't judge it.", how: <>Find the model with <Link className="underline" href="/blog/how-to-check-gpu-windows-11/">How to check your GPU</Link>.</> });
  }

  // CPU
  const lowThreads = goal === "everyday" ? threads > 0 && threads < 4 : threads > 0 && threads <= 4;
  if (lowThreads)
    out.push({ part: "Processor", priority: f === "desktop" ? "Next" : "Later", rank: f === "desktop" ? 55 : 20, why: `The browser reports ${threads} CPU threads. Current games, editors and build tools are written for six or more, so the processor will hold back a faster graphics card.`, how: f === "desktop" ? <>A CPU upgrade often means a new motherboard and RAM too. Look up what your socket supports in the <Link className="underline" href="/cpu/">CPU database</Link> and compare options on <Link className="underline" href="/compare/">Compare</Link>.</> : <>Laptop processors are soldered. Treat this as a sign the whole machine is near the end of its useful life for this work.</> });
  else if (threads > 0)
    out.push({ part: "Processor", priority: "Fine as is", rank: 0, why: `${threads} threads is enough that the processor is unlikely to be the first thing to change. Browsers can't see the model or its age, though.`, how: <>Measure it with the <Link className="underline" href="/cpu-benchmark/">CPU benchmark</Link>, and check for heat throttling with the <Link className="underline" href="/cpu-stress-test/">stress test</Link>.</> });

  out.sort((a, b) => b.rank - a.rank);
  const tone = (p: Advice["priority"]) => (p === "First" ? "bad" : p === "Next" ? "warn" : p === "Later" ? "neutral" : "ok");

  return (
    <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
      <Panel title="Tell us what the browser can't see">
        <div className="space-y-3">
          <Select label="What do you mainly use this PC for?" value={goal} onChange={setGoal} options={GOALS} />
          <Select label="Desktop or laptop?" value={f} onChange={(v) => setForm(v)} options={[["desktop", "Desktop"], ["laptop", "Laptop"]]} />
          <Select label="Installed RAM" value={r} onChange={(v) => setRam(v)} options={RAM_OPTIONS.map((x) => [x, `${x} GB`])} />
          <Select label="System drive" value={drive} onChange={setDrive} options={[["unknown", "I don't know"], ["hdd", "Hard disk (HDD)"], ["sata", "SATA SSD"], ["nvme", "NVMe SSD"]]} />
        </div>
        <p className="mt-3 text-xs text-muted">Browsers round the RAM they report and can&apos;t see drives, so set these yourself. Nothing you choose here leaves the page.</p>
      </Panel>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <Stat label="Detected graphics" value={gpuLabel(d)} mono={false} />
          <Stat label="CPU threads" value={d.cores ?? "—"} />
          <Stat label="RAM seen by browser" value={ramLabel(d.memory, d.ua)} />
        </div>
        <Panel title="What to upgrade, in order">
          <ol className="divide-y divide-line">
            {out.map((a) => (
              <li key={a.part} className="py-3 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium">{a.part}</p>
                  <Badge tone={tone(a.priority)}>{a.priority}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted">{a.why}</p>
                <p className="mt-1 text-sm">{a.how}</p>
              </li>
            ))}
          </ol>
        </Panel>
        <Note>
          These are rules of thumb applied to what your browser reports and what you entered. They can&apos;t see your exact CPU
          model, temperatures or how full your drive is. Before buying anything, run the benchmarks to confirm which part is
          actually slow.
        </Note>
      </div>
    </div>
  );
}
