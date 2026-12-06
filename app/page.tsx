import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import { QuickScan, FullReport, ScoreCard } from "@/components/tools/DeviceReport";
import { pageMeta, faqLd, webAppLd } from "@/lib/seo";
import { TOOLS, CATEGORY_LABELS, type ToolCategory } from "@/lib/site";
import { getPosts } from "@/lib/blog";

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
  const posts = getPosts().slice(0, 6);
  return (
    <>
      <JsonLd
        data={[
          webAppLd({ name: "InspectMyPC device scan", description: DESC, path: "/" }),
          faqLd(FAQS),
        ]}
      />
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
              <span className="size-1.5 rounded-full bg-ok" /> Runs in your browser · nothing to install
            </p>
            <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
              Check your PC specs online, instantly.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-muted">
              See your operating system, graphics card, memory, CPU threads, screen and network in one scan, then test
              your webcam, mic, keyboard, monitor and more. Readings stay on your device.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/check-my-pc/" className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-on-accent hover:opacity-90">
                Run full health check
              </Link>
              <Link href="#tools" className="rounded-lg border border-line bg-surface px-5 py-2.5 text-sm font-medium hover:bg-surface-2">
                Browse all {TOOLS.length} tools
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-5" id="scan">
            <p className="mb-3 font-mono text-xs text-muted">this device · live reading</p>
            <QuickScan />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <FullReport />
          <ScoreCard />
        </div>
      </section>

      <section id="tools" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-8 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">All tools</h2>
        <p className="mt-2 text-muted">Every tool works in the browser. Some ask for camera, microphone or full-screen permission first.</p>
        <div className="mt-8 space-y-10">
          {cats.map((c) => (
            <div key={c}>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">{CATEGORY_LABELS[c]}</h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {TOOLS.filter((t) => t.category === c).map((t) => (
                  <Link key={t.path} href={t.path} className="group flex gap-3 rounded-xl border border-line bg-surface p-4 transition hover:border-accent">
                    <span className="h-fit rounded-lg bg-accent-soft p-2 text-accent"><Icon name={t.icon} className="size-5" /></span>
                    <span>
                      <span className="block font-medium group-hover:text-accent">{t.name}</span>
                      <span className="mt-0.5 block text-sm text-muted">{t.blurb}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">Data</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Link href="/gpu/" className="group rounded-xl border border-line bg-surface p-4 hover:border-accent">
                <span className="block font-medium group-hover:text-accent">GPU database</span>
                <span className="mt-0.5 block text-sm text-muted">Specs for popular NVIDIA, AMD and Intel graphics cards.</span>
              </Link>
              <Link href="/can-my-gpu-run/" className="group rounded-xl border border-line bg-surface p-4 hover:border-accent">
                <span className="block font-medium group-hover:text-accent">Can my GPU run it?</span>
                <span className="mt-0.5 block text-sm text-muted">Compare your graphics card with official game requirements.</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px]">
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
          <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted">Latest guides</p>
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
