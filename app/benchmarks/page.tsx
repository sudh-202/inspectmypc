import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import SpotArt, { type SpotName } from "@/components/art/SpotArt";
import Pip from "@/components/art/Pip";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { abs, tool } from "@/lib/site";

const PATH = "/benchmarks/";
const DESC = "Free PC benchmarks and stress tests that run in your browser: CPU, GPU, RAM and disk speed, plus CPU and GPU stress tests. No download, nothing uploaded.";
export const metadata = pageMeta({ title: "PC Benchmarks Online — CPU, GPU, RAM & Disk Tests", description: DESC, path: PATH });

type Look = { art: SpotName; card: string; span: string };
const LOOK: Record<string, Look> = {
  "/cpu-benchmark/": { art: "chip", card: "bg-accent-soft", span: "lg:col-span-3" },
  "/gpu-benchmark/": { art: "gpu", card: "bg-ink text-bg", span: "lg:col-span-3" },
  "/ram-benchmark/": { art: "chip", card: "bg-surface", span: "lg:col-span-2" },
  "/storage-speed-test/": { art: "dial", card: "bg-surface", span: "lg:col-span-2" },
  "/check-my-pc-performance/": { art: "dial", card: "bg-ok-soft", span: "lg:col-span-2" },
  "/cpu-stress-test/": { art: "chip", card: "bg-warn-soft", span: "lg:col-span-3" },
  "/gpu-stress-test/": { art: "gpu", card: "bg-warn-soft", span: "lg:col-span-3" },
};
const ORDER = ["/cpu-benchmark/", "/gpu-benchmark/", "/ram-benchmark/", "/storage-speed-test/", "/check-my-pc-performance/", "/cpu-stress-test/", "/gpu-stress-test/"];

const ITEMS: { path: string; measures: string; time: string }[] = [
  { path: "/cpu-benchmark/", measures: "Six fixed workloads on one thread and on every logical processor, with a single-thread score, a multi-thread score and the scaling between them.", time: "About 25 seconds" },
  { path: "/gpu-benchmark/", measures: "Three rendered scenes at 1920 × 1080 in WebGPU or WebGL 2: uncapped average FPS, 1% lows, frame-time graphs and a score.", time: "About 25 seconds" },
  { path: "/ram-benchmark/", measures: "Memory write, read and copy throughput in GB/s, random-access time in nanoseconds and a multi-thread copy test.", time: "About 10 seconds" },
  { path: "/storage-speed-test/", measures: "Sequential read and write in MB/s and 4K random IOPS on the drive that holds your browser profile, through a temporary file that is deleted afterwards.", time: "10 to 60 seconds, depending on file size and drive" },
  { path: "/cpu-stress-test/", measures: "Full load on the threads you choose, throughput charted every second, and a flag for a sustained slowdown that is likely thermal throttling.", time: "1 to 30 minutes, or until you stop it" },
  { path: "/gpu-stress-test/", measures: "A sustained heavy render with live FPS, GPU work time per frame, 1% lows and a count of graphics context losses.", time: "1 to 30 minutes, or until you stop it" },
  { path: "/check-my-pc-performance/", measures: "A quick all-in-one check: CPU on one thread and all threads, memory copy speed and GPU shader throughput.", time: "About 20 seconds" },
];

export default function Page() {
  const items = ORDER.map((p) => ITEMS.find((i) => i.path === p)!).map((it) => ({ ...it, info: tool(it.path), look: LOOK[it.path] }));
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Benchmarks", path: PATH }]),
          {
            "@type": "ItemList",
            name: "Browser benchmarks and stress tests",
            itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, url: abs(it.path), name: it.info.name })),
          },
        ]}
      />
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Benchmarks" }]}
        title="Benchmarks and stress tests"
        art="dial"
        mood="wow"
        chips={["7 tests", "Under a minute", "No install", "Nothing uploaded"]}
        intro={<>Real work on your processor, graphics card, memory and drive, run from inside the browser. Every test says plainly what a browser can and can&apos;t measure.</>}
      >
        <Link href="/check-my-pc-performance/" className="btn-signal inline-flex rounded-full px-5 py-3 text-sm font-bold">Run the quick test</Link>
        <Link href="/cpu-benchmark/" className="inline-flex rounded-full border border-line bg-surface-2 px-5 py-3 text-sm font-bold text-ink hover:border-accent">CPU benchmark</Link>
      </PageHero>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="mt-14 text-2xl sm:text-3xl">Pick a test</h2>
        <ul className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {items.map((it) => (
            <li key={it.path} className={it.look.span}>
              <Link href={it.path} className={`group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-line p-5 transition-transform hover:-translate-y-0.5 sm:p-6 ${it.look.card}`}>
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-11 place-items-center rounded-2xl bg-signal text-signal-ink">
                    <Icon name={it.info.icon} className="size-5" />
                  </span>
                  <SpotArt name={it.look.art} className="-mr-2 -mt-2 h-20 w-auto opacity-90 sm:h-24" />
                </div>
                <span className="mt-3 block font-display text-xl font-extrabold leading-tight">{it.info.name}</span>
                <span className="mt-2 block text-sm leading-relaxed opacity-75">{it.measures}</span>
                <span className="mt-auto pt-4">
                  <span className="inline-flex rounded-full bg-bg/60 px-3 py-1 text-xs font-semibold text-ink">{it.time}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <section className="mt-14 grid grid-cols-[minmax(0,1fr)] items-center gap-6 rounded-[2rem] border border-line bg-surface p-5 sm:p-8 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <Pip mood="thinking" className="mx-auto h-36 w-auto lg:h-44" />
          <div>
            <h2 className="text-2xl sm:text-3xl">Not sure which to run?</h2>
            <ol className="mt-5 grid gap-3 md:grid-cols-3">
              {[
                { t: "Start broad", d: "The quick performance test checks CPU, memory and GPU in about 20 seconds.", href: "/check-my-pc-performance/" },
                { t: "Zoom in", d: "Run the full benchmark for whichever part scored lowest.", href: "/cpu-benchmark/" },
                { t: "Add heat", d: "Suspect throttling? A stress test shows whether speed drops as it warms up.", href: "/cpu-stress-test/" },
              ].map((s, i) => (
                <li key={s.t}>
                  <Link href={s.href} className="flex h-full gap-3 rounded-2xl bg-surface-2 p-4 hover:ring-1 hover:ring-accent">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink font-display text-sm font-extrabold text-bg">{i + 1}</span>
                    <span>
                      <span className="block font-semibold">{s.t}</span>
                      <span className="mt-1 block text-sm text-muted">{s.d}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

      <section className="prose-site mt-14 max-w-3xl">
        <h2>Browser benchmarks and desktop benchmarks</h2>
        <p>
          A browser benchmark runs inside a sandbox. Its code is JavaScript, WebGL or WebGPU, translated by the browser
          before it reaches your hardware, and it can&apos;t see temperatures, clock speeds, voltages or the exact
          parts in your PC. A desktop benchmark is a native program with direct access to all of that. So the two
          answer different questions, and their numbers can&apos;t be compared with each other.
        </p>
        <p>
          Use the tests here when you want an answer in under a minute with no install: checking a second-hand laptop
          before you pay, seeing whether a PC is slower on battery, comparing before and after cleaning the fans or
          updating a driver, or finding out whether performance falls off as the machine heats up. Compare runs of the
          same test in the same browser and the results are consistent and useful.
        </p>
        <p>Reach for a desktop tool when you need a number other people will recognise, or a test the browser can&apos;t do:</p>
        <ul>
          <li><strong>Cinebench</strong> renders a 3D scene with every core using native code and the full instruction set. Use it to compare your CPU with published reviews.</li>
          <li><strong>Geekbench</strong> runs a wide mix of native CPU tasks and has a public results database, which makes it handy for comparing across phones, laptops and desktops.</li>
          <li><strong>3DMark</strong> uses game-style DirectX and Vulkan workloads, including ray tracing, and is the usual reference for graphics cards and gaming performance.</li>
          <li><strong>CrystalDiskMark</strong> bypasses the operating system&apos;s file cache and queues many requests at once, so it shows what a drive can really do. Our disk test goes through the browser and the cache and reads lower on writes.</li>
          <li><strong>MemTest86</strong> boots from a USB stick and checks every memory address for errors. Nothing in a browser can do that; our RAM test measures speed only.</li>
        </ul>
        <p>
          A sensible order: start with the <Link href="/check-my-pc-performance/">quick PC performance test</Link>, run
          the individual benchmark for whichever part looks weak, then a stress test if you suspect heat. If the
          result still doesn&apos;t make sense, confirm it with the matching desktop tool. To see what hardware the
          browser detects in the first place, open <Link href="/check-my-pc-specs/">PC specs checker</Link>.
        </p>
      </section>
      </div>
    </>
  );
}
