import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { abs, tool } from "@/lib/site";

const PATH = "/benchmarks/";
const DESC = "Free PC benchmarks and stress tests that run in your browser: CPU, GPU, RAM and disk speed, plus CPU and GPU stress tests. No download, nothing uploaded.";
export const metadata = pageMeta({ title: "PC Benchmarks Online — CPU, GPU, RAM & Disk Tests", description: DESC, path: PATH });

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
  const items = ITEMS.map((it) => ({ ...it, info: tool(it.path) }));
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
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
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">Benchmarks</span>
      </nav>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Benchmarks and stress tests</h1>
      <p className="mt-3 max-w-3xl text-lg text-muted">
        Seven tests that run real work on your processor, graphics card, memory and drive from inside the browser.
        Nothing to install, nothing uploaded, and every page says plainly what a browser can and can&apos;t measure.
      </p>

      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {items.map((it) => (
          <li key={it.path}>
            <Link href={it.path} className="group flex h-full gap-4 rounded-xl border border-line bg-surface p-4 hover:border-accent sm:p-5">
              <span className="mt-0.5 h-fit shrink-0 rounded-lg bg-accent-soft p-2 text-accent">
                <Icon name={it.info.icon} className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[1.05rem] font-semibold leading-tight group-hover:text-accent">{it.info.name}</span>
                <span className="mt-1.5 block text-sm leading-relaxed text-muted">{it.measures}</span>
                <span className="mt-2 block font-mono text-xs text-muted">{it.time}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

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
  );
}
