import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { BrowserVsDesktop } from "@/components/Explainers";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { abs, tool } from "@/lib/site";

const PATH = "/benchmarks/";
const DESC = "Free PC benchmarks and stress tests that run in your browser: CPU, GPU, RAM and disk speed, plus CPU and GPU stress tests. No download, nothing uploaded.";
export const metadata = pageMeta({ title: "PC Benchmarks Online — CPU, GPU, RAM & Disk Tests", description: DESC, path: PATH });

/** Screenshots of the tests at work (public/images/tools), with the size of each file. */
const SHOTS: Record<string, { size: [number, number]; alt: string }> = {
  "/gpu-stress-test/": { size: [900, 504], alt: "The 3D scene the GPU stress test draws: ringed spheres and cubes on a checkered floor" },
  "/cpu-stress-test/": { size: [900, 486], alt: "Throughput graph and one yellow bar per CPU thread" },
  "/storage-speed-test/": { size: [900, 486], alt: "Read and write results from the disk speed test" },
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
  const items = ORDER.map((p) => ITEMS.find((i) => i.path === p)!).map((it) => ({ ...it, info: tool(it.path) }));
  const [lead, ...others] = Object.keys(SHOTS).map((p) => items.find((i) => i.path === p)!);
  const plain = items.filter((i) => !SHOTS[i.path]);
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
        photo="bench"
        facts="7 tests, most of them under a minute. No install, nothing uploaded."
        intro={<>Real work on your processor, graphics card, memory and drive, run from inside the browser. Every test says plainly what a browser can and can&apos;t measure.</>}
      >
        <Link href="/check-my-pc-performance/" className="btn-signal inline-flex rounded-full px-5 py-3 text-sm font-bold">Run the quick test</Link>
        <Link href="/cpu-benchmark/" className="inline-flex rounded-full border border-line bg-surface-2 px-5 py-3 text-sm font-bold text-ink hover:border-accent">CPU benchmark</Link>
      </PageHero>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="mt-14 text-2xl sm:text-3xl">Pick a test</h2>
        <div className="mt-6 grid gap-x-10 gap-y-10 lg:grid-cols-12">
          <Shot it={lead} className="lg:col-span-7" />
          <ul className="divide-y divide-line self-start border-y border-line lg:col-span-5">
            {plain.map((it) => (
              <li key={it.path}>
                <Link href={it.path} className="group block py-4">
                  <span className="block font-display text-xl font-bold leading-snug decoration-signal decoration-[3px] underline-offset-4 group-hover:underline">{it.info.name}</span>
                  <span className="mt-1 block leading-relaxed text-muted">{it.measures}</span>
                  <span className="mt-1 block text-sm text-muted">{it.time}</span>
                </Link>
              </li>
            ))}
          </ul>
          {others.map((it) => <Shot key={it.path} it={it} className="lg:col-span-6" />)}
        </div>

        <section className="mt-16">
          <h2 className="text-2xl sm:text-3xl">Not sure which to run?</h2>
          <ol className="mt-5 grid gap-x-10 gap-y-6 md:grid-cols-3">
            {[
              { t: "Start broad", d: "The quick performance test checks CPU, memory and GPU in about 20 seconds.", href: "/check-my-pc-performance/" },
              { t: "Zoom in", d: "Run the full benchmark for whichever part scored lowest.", href: "/cpu-benchmark/" },
              { t: "Add heat", d: "Suspect throttling? A stress test shows whether speed drops as it warms up.", href: "/cpu-stress-test/" },
            ].map((s, i) => (
              <li key={s.t} className="border-t-[3px] border-signal pt-3">
                <Link href={s.href} className="group block">
                  <span className="block font-display text-lg font-bold decoration-signal decoration-[3px] underline-offset-4 group-hover:underline">{i + 1}. {s.t}</span>
                  <span className="mt-1 block leading-relaxed text-muted">{s.d}</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

      <section className="prose-site mt-14 max-w-5xl">
        <h2>Browser benchmarks and desktop benchmarks</h2>
        <p>A browser benchmark runs JavaScript, WebGL or WebGPU inside a sandbox; a desktop benchmark is a native program with direct access to the hardware. They answer different questions, so their numbers can&apos;t be compared.</p>
        <BrowserVsDesktop />
        <p>
          A sensible order: start with the <Link href="/check-my-pc-performance/">quick PC performance test</Link>, run
          the individual benchmark for whichever part looks weak, then a stress test if you suspect heat. If the
          result still doesn&apos;t make sense, confirm it with the matching desktop tool. To see what hardware the
          browser detects in the first place, open{" "}<Link href="/check-my-pc-specs/">PC specs checker</Link>.
        </p>
      </section>
      </div>
    </>
  );
}

function Shot({ it, className }: { it: { path: string; measures: string; time: string; info: { name: string } }; className: string }) {
  const { size, alt } = SHOTS[it.path];
  return (
    <Link href={it.path} className={`group block ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/tools${it.path.slice(0, -1)}.webp`} alt={alt} width={size[0]} height={size[1]} loading="lazy" decoding="async" className="block h-auto w-full rounded-md border border-line" />
      <span className="mt-3.5 block font-display text-xl font-bold leading-snug decoration-signal decoration-[3px] underline-offset-4 group-hover:underline">{it.info.name}</span>
      <span className="mt-1 block leading-relaxed text-muted">{it.measures}</span>
      <span className="mt-1 block text-sm text-muted">{it.time}</span>
    </Link>
  );
}
