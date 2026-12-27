import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import Compare from "@/components/tools/Compare";
import StageHero from "@/components/StageHero";
import { BlenderExplainer, CheckYourOwn, PairCard, ReadComparison } from "@/components/Explainers";
import { BLENDER_INFO, CPUS, CPU_PAIRS, CPU_SOURCE, cpuBySlug, fmtIsoDate, gpuPairs, pairName } from "@/lib/cpuData";
import { GPUS, gpuBySlug } from "@/lib/gpuData";
import { pageMeta, breadcrumbLd, faqLd, webAppLd } from "@/lib/seo";

const PATH = "/compare/";
const GPU_PAIRS = gpuPairs(GPUS);
const DESC = `Compare two processors or two graphics cards side by side: cores, clocks, cache, memory and power for ${CPUS.length} CPUs and ${GPUS.length} GPUs, with Blender medians.`;

export const metadata = pageMeta({ title: "Compare CPUs and GPUs Side by Side", description: DESC, path: PATH });

const FAQS = [
  {
    q: "Does the tool say which one is faster?",
    a: "For graphics cards, yes: it gives our estimate of the difference in games, based on Tom's Hardware's 1080p test results and, for cards they did not test, on the specs. For processors it gives the difference in 3D rendering when Blender users have tested both, but nothing for games, because we have no figure for that. Your own result also depends on the software, the rest of the PC and, in laptops, on power and cooling.",
  },
  {
    q: "Where do the benchmark numbers come from?",
    a: "From Blender Open Data, the public results database of the Blender Benchmark, which is released as CC0. We take the median of submitted runs per chip and per Blender version and show how many runs it's based on. A chip with fewer than five matching runs gets no score, because so few runs give no firm result. We don't use Geekbench, PassMark, Cinebench or UserBenchmark figures, because their terms don't allow republishing them.",
  },
  {
    q: "Can it detect my own CPU or graphics card?",
    a: "It can usually detect the graphics card, because browsers expose the GPU name through WebGL, and the GPU tab has a button to fill it in. It can't detect the processor: browsers report only the number of threads, not the model. Find your CPU name in Task Manager on Windows or About This Mac, then pick it from the list.",
  },
  {
    q: "Why are there no FPS figures?",
    a: "Frame rates depend on the game, its settings, the resolution, the driver version and the other parts in the PC, and we have no licensed, measured data set that covers the chips here. Showing frame rates would mean inventing numbers. The comparison sticks to specifications, one real rendering benchmark and, for graphics cards, an estimate of how much faster one card is on average.",
  },
  {
    q: "Is a higher clock speed or a lower TDP better?",
    a: "Not by itself. A newer design can do more work at a lower clock, so GHz only compares between chips of the same generation. TDP is a power and cooling rating: a lower number means less heat to remove, but often less sustained performance too. That's why the table shows these rows without highlighting either side.",
  },
  {
    q: "Can I share a comparison?",
    a: "Yes. The two chips you pick are stored in the page address after the # sign, so copying the URL from your browser shares the exact comparison. Nothing about your choice is sent to a server.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          webAppLd({ name: "CPU and GPU comparison", description: DESC, path: PATH }),
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Compare", path: PATH }]),
          faqLd(FAQS),
        ]}
      />
      <StageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Compare" }]}
        title="Put two chips head to head"
        img="/images/home/versus.webp"
        alt="Two processors standing face to face, one lit amber and one lit blue"
        intro={<>{CPUS.length} processors and {GPUS.length} graphics cards. Published specs, real Blender results and, for graphics cards, an estimate of the speed in games.</>}
      />
      <div className="relative z-10 mx-auto -mt-16 max-w-7xl px-4 sm:px-6">
        <section aria-label="Compare CPUs and GPUs"><Compare /></section>
      </div>

      <div className="mx-auto mt-20 max-w-7xl px-4 sm:px-6">
        <section>
          <h2 className="text-3xl sm:text-4xl">Processor comparisons</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CPU_PAIRS.slice(0, 8).map((p) => (
              <li key={p.slug}>
                <PairCard href={`/compare/cpu/${p.slug}/`} a={{ name: pairName(cpuBySlug(p.a)!), vendor: cpuBySlug(p.a)!.vendor }} b={{ name: pairName(cpuBySlug(p.b)!), vendor: cpuBySlug(p.b)!.vendor }} />
              </li>
            ))}
          </ul>
          <details className="group mt-3">
            <summary className="cursor-pointer list-none rounded-xl border border-line py-3.5 text-center font-semibold hover:border-ink group-open:hidden [&::-webkit-details-marker]:hidden">Show all {CPU_PAIRS.length} processor matchups</summary>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {CPU_PAIRS.slice(8).map((p) => (
                <li key={p.slug}>
                  <PairCard href={`/compare/cpu/${p.slug}/`} a={{ name: pairName(cpuBySlug(p.a)!), vendor: cpuBySlug(p.a)!.vendor }} b={{ name: pairName(cpuBySlug(p.b)!), vendor: cpuBySlug(p.b)!.vendor }} />
                </li>
              ))}
            </ul>
          </details>
        </section>
        <section className="mt-14">
          <h2 className="text-3xl sm:text-4xl">Graphics card comparisons</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {GPU_PAIRS.slice(0, 8).map((p) => (
              <li key={p.slug}>
                <PairCard href={`/compare/gpu/${p.slug}/`} a={{ name: gpuBySlug(p.a)!.name, vendor: gpuBySlug(p.a)!.vendor }} b={{ name: gpuBySlug(p.b)!.name, vendor: gpuBySlug(p.b)!.vendor }} />
              </li>
            ))}
          </ul>
          <details className="group mt-3">
            <summary className="cursor-pointer list-none rounded-xl border border-line py-3.5 text-center font-semibold hover:border-ink group-open:hidden [&::-webkit-details-marker]:hidden">Show all {GPU_PAIRS.length} graphics card matchups</summary>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {GPU_PAIRS.slice(8).map((p) => (
                <li key={p.slug}>
                  <PairCard href={`/compare/gpu/${p.slug}/`} a={{ name: gpuBySlug(p.a)!.name, vendor: gpuBySlug(p.a)!.vendor }} b={{ name: gpuBySlug(p.b)!.name, vendor: gpuBySlug(p.b)!.vendor }} />
                </li>
              ))}
            </ul>
          </details>
        </section>
        <section className="mt-14">
          <h2 className="text-3xl sm:text-4xl">Check your own hardware</h2>
          <p className="mt-3 max-w-2xl text-muted">A spec sheet describes a chip, not your machine. These three measure or name what you have.</p>
          <div className="mt-6"><CheckYourOwn /></div>
        </section>
      </div>

      <div className="mx-auto mt-20 grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article className="prose-site min-w-0">
          <h2>How to read a comparison</h2>
          <ReadComparison />
          <p>
            Each row puts the same spec for both chips next to each other. A cell is highlighted only when a higher
            number is plainly more of something: more cores, more threads, more cache, more video memory, more memory
            bandwidth, or a higher measured Blender score. Everything else is shown without a winner, on purpose.
          </p>
          <p>
            <strong>Cores and threads</strong>{" "}
            tell you how much work a processor can do at once. They matter most for
            rendering, video export, compiling and running many programs together, and much less for a typical game.
            Many Intel chips, and all Apple M-series chips, mix fast performance cores with smaller efficiency cores.
            The table shows that split, because 14 cores made of 6 fast and 8 small ones aren&apos;t the same as 14
            identical cores.
          </p>
          <p>
            <strong>Clock speed</strong>{" "}
            is how fast a core ticks, not how much it gets done per tick. It&apos;s a fair
            comparison between two chips of the same generation and a poor one across generations or brands.{" "}
            <strong>TDP and base power</strong>{" "}describe the heat a cooler has to handle. Lower is easier to cool and
            quieter; higher usually goes with more sustained speed. Neither direction is simply better, so check that
            your cooler and power supply suit the figure.
          </p>
          <p>
            For graphics cards, <strong>video memory</strong>{" "}decides whether high-resolution textures, 3D scenes or AI
            models fit at all.{" "}<strong>FP32 compute</strong>{" "}
            is a theoretical peak that orders cards well within one
            brand and generation, but AMD, Nvidia and Intel turn it into frames differently, so the tool doesn&apos;t
            highlight it across brands.
          </p>
          <h2>What the Blender number means</h2>
          <BlenderExplainer />
          <p>
            The Blender Benchmark renders three fixed scenes with the Cycles engine and reports samples per minute for
            each. We add the three together and take the median across the runs people submitted for that chip on one
            Blender version, currently {BLENDER_INFO.versions.join(" or ")}. Two chips are only compared on the same
            version, and the number of runs is always shown, so you can tell a median built on 600 runs from one built
            on 5, the fewest we accept.
          </p>
          <p>
            It&apos;s a rendering test. It rewards many cores on a CPU and raw ray-tracing throughput on a GPU, so
            it&apos;s a good guide for 3D and video work and only a loose one for games or everyday use. Graphics
            cards are measured on their own vendor&apos;s backend (OptiX for Nvidia, HIP for AMD, oneAPI for Intel).
          </p>
          <h2>Where the data comes from</h2>
          <p>
            Processor specifications are parsed from Wikipedia&apos;s processor tables, fetched on{" "}
            {fmtIsoDate(CPU_SOURCE.fetched)} and used under <a href={CPU_SOURCE.licenceUrl}>{CPU_SOURCE.licence}</a>.
            Graphics card specifications also come from Wikipedia, through the gpu-info-api dataset. Benchmark medians
            come from{" "}<a href={BLENDER_INFO.url}>Blender Open Data</a>, released as CC0. Where a source doesn&apos;t
            list a value, the table says &quot;Not listed&quot; instead of filling the gap.
          </p>

          <h2 id="faq">Frequently asked questions</h2>
          <div className="not-prose divide-y divide-line border-y border-line">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-3.5">
                <summary className="cursor-pointer list-none font-medium [&::-webkit-details-marker]:hidden">
                  <span className="mr-2 inline-block text-accent transition-transform group-open:rotate-90">›</span>
                  {f.q}
                </summary>
                <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </article>

        <aside className="space-y-8 lg:sticky lg:top-20 lg:self-start">
          <div>
            <p className="mb-2 font-display text-sm font-extrabold">Databases</p>
            <ul>
              <li><Link className="block py-1.5 font-medium underline-offset-4 decoration-signal decoration-[3px] hover:underline" href="/cpu/">CPU database ({CPUS.length})</Link></li>
              <li><Link className="block py-1.5 font-medium underline-offset-4 decoration-signal decoration-[3px] hover:underline" href="/gpu/">GPU database ({GPUS.length})</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-2 font-display text-sm font-extrabold">Measure your own</p>
            <ul>
              <li><Link className="block py-1.5 font-medium underline-offset-4 decoration-signal decoration-[3px] hover:underline" href="/cpu-benchmark/">CPU benchmark</Link></li>
              <li><Link className="block py-1.5 font-medium underline-offset-4 decoration-signal decoration-[3px] hover:underline" href="/gpu-benchmark/">GPU benchmark</Link></li>
              <li><Link className="block py-1.5 font-medium underline-offset-4 decoration-signal decoration-[3px] hover:underline" href="/gpu-detector/">GPU detector</Link></li>
              <li><Link className="block py-1.5 font-medium underline-offset-4 decoration-signal decoration-[3px] hover:underline" href="/check-my-pc-performance/">PC performance test</Link></li>
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
