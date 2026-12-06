import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import { QuickScan, FullReport, ScoreCard } from "@/components/tools/DeviceReport";
import { pageMeta, faqLd, webAppLd } from "@/lib/seo";
import { TOOLS, CATEGORY_LABELS, type ToolCategory } from "@/lib/site";
import { getPublishedPosts } from "@/lib/blog";
import LiveTrace from "@/components/LiveTrace";

const TITLE = "Check My PC Specs Online — Free Device Health Report | InspectMyPC";
const DESC =
  "Instantly check your PC specs online: CPU, GPU, RAM, battery, browser, network & more. Get a free device health score with no downloads, no signup, 100% private.";

export const metadata = pageMeta({ title: TITLE, description: DESC, path: "/", absoluteTitle: true });

const FAQS = [
  {
    q: "Can I check my PC specs online?",
    a: "Yes. Open this page and your browser reports your operating system, browser, logical CPU thread count, an approximate RAM figure, your graphics card name, screen resolution, network estimates, battery status (in Chromium browsers) and storage quota. Nothing to install. For the exact CPU model or RAM speed, use the operating system's own tools; our guides show where to look.",
  },
  {
    q: "Is it safe to check my PC with a website?",
    a: "InspectMyPC only reads standard browser APIs that any website can read, and it processes the results inside your browser tab. Your readings are not uploaded or stored. The page does load Google Analytics to count visits. Camera, microphone and gamepad tests ask for permission first and their data never leaves your device.",
  },
  {
    q: "Why does my RAM show 8 GB when I have 16 GB or 32 GB?",
    a: "Chrome, Edge and other Chromium browsers round the reported memory and cap it at 8 GB to make users harder to fingerprint, so 8 GB here means 8 GB or more. Firefox and Safari don't report memory at all. Task Manager (Windows) or About This Mac shows the exact figure.",
  },
  {
    q: "Can a website see my exact CPU model?",
    a: "No. Browsers expose only the number of logical processors (threads), not the processor name, clock speed or generation. To find the model, open Settings > System > About on Windows or About This Mac on a Mac, or follow our What CPU do I have guide.",
  },
  {
    q: "Why does my GPU show as Intel or 'ANGLE' when I have an NVIDIA card?",
    a: "On laptops with two GPUs, browsers often run on the power-saving integrated GPU. ANGLE is the translation layer Chrome uses on Windows, and the real GPU name is usually inside the brackets. Set the browser to High performance in Windows Settings > System > Display > Graphics to have it use the dedicated card.",
  },
  {
    q: "How are the device scores calculated?",
    a: "Each score is a weighted mix of three inputs: CPU thread count, browser-reported RAM, and GPU capability. The GPU input uses the card's published FP32 throughput when we can match it to our GPU database. The weights are shown next to every score. They are a rough guide, not a benchmark.",
  },
];

export default function Home() {
  const cats = Object.keys(CATEGORY_LABELS) as ToolCategory[];
  const posts = getPublishedPosts().slice(0, 6);
  return (
    <>
      <JsonLd
        data={[
          webAppLd({ name: "InspectMyPC device scan", description: DESC, path: "/" }),
          faqLd(FAQS),
        ]}
      />
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_1.05fr] lg:items-start">
          <div className="lg:pt-4">
            <h1 className="text-[2.6rem] font-semibold leading-[1.04] sm:text-[3.4rem]">
              Check your PC specs online, then put it on the bench.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              One page reads your graphics card, memory, CPU threads, screen and network. Then run real benchmarks,
              stress tests and monitor checks, all in the browser. Nothing to install, and your readings stay on this device.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/check-my-pc/" className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-on-accent hover:brightness-110">
                Run full health check
              </Link>
              <Link href="/benchmarks/" className="rounded-lg border border-line bg-surface px-5 py-2.5 text-sm font-medium hover:bg-surface-2">
                Benchmark this PC
              </Link>
            </div>
          </div>
          <div className="rounded-xl border border-line bg-surface p-4 sm:p-5" id="scan">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-[0.95rem] font-semibold">This device, read just now</p>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted"><span className="size-1.5 rounded-full bg-ok" />live</span>
            </div>
            <QuickScan />
            <LiveTrace className="mt-4" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">Benchmarks and stress tests</h2>
            <p className="mt-2 max-w-2xl text-muted">Measured numbers from real workloads, not estimates. Each one tells you how long it takes before you start.</p>
          </div>
          <Link href="/benchmarks/" className="text-sm font-medium text-accent underline underline-offset-4">How browser benchmarks work</Link>
        </div>
        <ul className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {[...TOOLS.filter((t) => t.category === "benchmark"), TOOLS.find((t) => t.path === "/check-my-pc-performance/")!].map((t) => (
            <li key={t.path} className="bg-surface">
              <Link href={t.path} className="group flex h-full items-start gap-3 p-4 hover:bg-surface-2">
                <Icon name={t.icon} className="mt-0.5 size-5 shrink-0 text-accent" />
                <span>
                  <span className="block font-medium group-hover:text-accent">{t.name}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-muted">{t.blurb}</span>
                </span>
              </Link>
            </li>
          ))}
          <li aria-hidden="true" className="hidden bg-surface sm:block" />
          <li aria-hidden="true" className="hidden bg-surface lg:block" />
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <FullReport />
          <ScoreCard />
        </div>
      </section>

      <section id="tools" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-16 sm:px-6">
        <h2 className="text-2xl font-semibold sm:text-3xl">Every tool, by what you want to check</h2>
        <p className="mt-2 max-w-2xl text-muted">All of them work in the browser. A few ask for camera, microphone or full-screen permission first.</p>
        <div className="mt-8 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {cats.filter((c) => c !== "benchmark").map((c) => (
            <div key={c}>
              <h3 className="border-b border-line pb-2 text-[0.95rem] font-semibold">{CATEGORY_LABELS[c]}</h3>
              <ul>
                {TOOLS.filter((t) => t.category === c).map((t) => (
                  <li key={t.path} className="border-b border-line">
                    <Link href={t.path} className="group flex items-start gap-3 py-2.5">
                      <Icon name={t.icon} className="mt-0.5 size-4 shrink-0 text-muted group-hover:text-accent" />
                      <span className="min-w-0">
                        <span className="block text-[0.95rem] font-medium group-hover:text-accent">{t.name}</span>
                        <span className="block text-sm leading-snug text-muted">{t.blurb}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="border-b border-line pb-2 text-[0.95rem] font-semibold">Hardware data and comparisons</h3>
            <ul>
              {[
                ["/compare/", "Compare CPUs & GPUs", "Two processors or graphics cards side by side."],
                ["/cpu/", "CPU database", "Cores, threads, clocks and sockets for Intel, AMD and Apple chips."],
                ["/gpu/", "GPU database", "Specs for popular NVIDIA, AMD and Intel graphics cards."],
                ["/can-my-gpu-run/", "Can my GPU run it?", "Your graphics card against official game requirements."],
              ].map(([href, name, blurb]) => (
                <li key={href} className="border-b border-line">
                  <Link href={href} className="group flex items-start gap-3 py-2.5">
                    <Icon name="scale" className="mt-0.5 size-4 shrink-0 text-muted group-hover:text-accent" />
                    <span className="min-w-0">
                      <span className="block text-[0.95rem] font-medium group-hover:text-accent">{name}</span>
                      <span className="block text-sm leading-snug text-muted">{blurb}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="prose-site min-w-0">
          <h2>What this check can and can&apos;t see</h2>
          <p>
            When the page loads, your browser answers a handful of standard questions that every website is allowed to
            ask: which operating system and browser you use, how many logical processors the CPU has, roughly how much
            memory is installed, which graphics chip draws the page, the size and pixel density of the screen, and an
            estimate of your connection quality. InspectMyPC turns those answers into a readable report. The work happens
            in your browser tab; the readings are not uploaded.
          </p>
          <p>
            Browsers deliberately hide some details to make people harder to track. That shapes what you see here:
          </p>
          <ul>
            <li><strong>CPU:</strong> you get the thread count (for example 12 on a 6-core, 12-thread chip), not the model name or clock speed.</li>
            <li><strong>RAM:</strong> Chromium browsers round memory down to 0.25, 0.5, 1, 2, 4 or 8 GB and never report more than 8. Firefox and Safari report nothing.</li>
            <li><strong>GPU:</strong> usually the real model name, but Safari and some privacy settings replace it with a generic label, and laptops often show the integrated chip the browser is running on.</li>
            <li><strong>Storage:</strong> the browser reports how much it would let a website store, not the size of your drive.</li>
            <li><strong>Not visible at all:</strong> TPM, Secure Boot, motherboard, drive health, temperatures and exact RAM speed. Those need the operating system&apos;s own tools.</li>
          </ul>
          <p>
            Where a browser hides something, the report says so instead of guessing. Each tool page explains how to read
            its numbers and where to find the exact figure on Windows, macOS and Linux.
          </p>

          <h2>How to read the device scores</h2>
          <p>
            The scores combine three inputs on a 0 to 100 scale. CPU threads map to a curve where 4 threads is about 50
            and 16 threads is about 94. RAM uses the browser&apos;s figure, so 8 GB (meaning 8 GB or more) is the top
            value at 85. The GPU input uses the card&apos;s published single-precision (FP32) throughput from our GPU
            database when the name matches, on a logarithmic scale, so a card with four times the compute gains 25
            points. Each use-case score weights those inputs differently, and the weights are printed under each bar.
          </p>
          <p>
            Treat them as a quick sanity check: a 35 in Gaming on a thin-and-light laptop is expected, and a high
            Developer score tells you thread count and memory aren&apos;t the bottleneck. When you want measured numbers
            rather than estimates, the <Link href="/check-my-pc-performance/">performance test</Link> runs real CPU and
            GPU workloads for about 20 seconds.
          </p>

          <h2>Who uses a browser-based PC check</h2>
          <ul>
            <li><strong>Before buying a game or app:</strong> confirm the GPU and memory, then compare with the publisher&apos;s requirements on <Link href="/can-my-gpu-run/">Can my GPU run it?</Link></li>
            <li><strong>Remote help:</strong> ask someone to open the page and press Copy report, instead of walking them through dxdiag over the phone.</li>
            <li><strong>Buying a used laptop or monitor:</strong> run the <Link href="/dead-pixel-test/">dead pixel test</Link>, <Link href="/keyboard-tester/">keyboard tester</Link> and <Link href="/battery-checker/">battery checker</Link> on the spot.</li>
            <li><strong>Before a video call or exam:</strong> check the <Link href="/webcam-test/">webcam</Link>, <Link href="/mic-test/">microphone</Link> and <Link href="/internet-speed-analysis/">connection</Link>.</li>
          </ul>

          <h2>Privacy</h2>
          <p>
            Device readings are computed and displayed locally. Camera and microphone streams stay in the page and stop
            when you leave it. The internet speed test is the one tool that transfers data, to Cloudflare&apos;s public
            speed-test servers, and only when you press Start. We use Google Analytics to count page views. Details are
            in the <Link href="/privacy/">privacy policy</Link>.
          </p>

          <h2 id="faq">Frequently asked questions</h2>
          <div className="space-y-2">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-lg border border-line bg-surface px-4 py-3">
                <summary className="cursor-pointer list-none font-medium [&::-webkit-details-marker]:hidden">
                  <span className="mr-2 inline-block text-accent transition-transform group-open:rotate-90">›</span>
                  {f.q}
                </summary>
                <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </article>
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <p className="mb-3 text-sm font-semibold">Latest guides</p>
          <ul className="space-y-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}/`} className="block text-sm leading-snug hover:text-accent">{p.title}</Link>
              </li>
            ))}
          </ul>
          <Link href="/blog/" className="mt-4 inline-block text-sm text-accent underline">All guides</Link>
        </aside>
      </section>
    </>
  );
}
