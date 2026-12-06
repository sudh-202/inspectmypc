import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import { QuickScan, FullReport, ScoreCard } from "@/components/tools/DeviceReport";
import { pageMeta, faqLd, webAppLd } from "@/lib/seo";
import { TOOLS, CATEGORY_LABELS, type ToolCategory } from "@/lib/site";
import { getPublishedPosts } from "@/lib/blog";
import LiveTrace from "@/components/LiveTrace";
import GameSearch from "@/components/GameSearch";
import Pip from "@/components/art/Pip";
import SpotArt, { type SpotName } from "@/components/art/SpotArt";
import GameArt from "@/components/GameArt";
import { GAMES } from "@/lib/gpuData";
import { CPUS } from "@/lib/cpuData";
import { GPUS } from "@/lib/gpuData";
import { CONSOLES } from "@/lib/consoleData";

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
  const allPosts = getPublishedPosts();
  const posts = allPosts.slice(0, 6);
  const featured = allPosts.slice(0, 3);
  const gameOptions = GAMES.map((g) => ({ slug: g.slug, name: g.name }));
  const POPULAR = ["Cyberpunk 2077", "Counter-Strike 2", "Baldur's Gate 3", "Elden Ring", "Fortnite", "Apex Legends", "Helldivers 2", "Forza Horizon 5", "Red Dead Redemption 2", "Grand Theft Auto V", "Valorant", "Palworld"];
  const picked = POPULAR.map((n) => GAMES.find((g) => g.name.toLowerCase().includes(n.toLowerCase()))).filter(Boolean) as typeof GAMES;
  const wall = [...picked, ...GAMES.filter((g) => !picked.includes(g))].slice(0, 12);
  return (
    <>
      <JsonLd
        data={[
          webAppLd({ name: "InspectMyPC device scan", description: DESC, path: "/" }),
          faqLd(FAQS),
        ]}
      />

      {/* Hero: headline and game search on the left, one calm illustration on the right. */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm font-medium">
              <span className="size-2 rounded-full bg-ok" />
              {TOOLS.length} free tools, all running in your browser
            </p>
            <h1 className="mt-5 text-[2.5rem] leading-[1.02] sm:text-6xl lg:text-[4.25rem]">
              Put your PC on the&nbsp;bench.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              See what your computer is made of, run benchmarks and stress tests, check your screen for dead pixels, and
              find out which games it can run. Nothing to install. Nothing uploaded.
            </p>
            <GameSearch games={gameOptions} className="mt-7 max-w-xl" />
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/check-my-pc/" className="btn-signal inline-flex items-center rounded-xl px-5 py-3 text-base font-bold">Scan this PC</Link>
              <Link href="/benchmarks/" className="inline-flex items-center rounded-xl border border-line bg-surface px-5 py-3 text-base font-semibold hover:border-ink">Run a benchmark</Link>
            </div>
          </div>
          <div className="relative mx-auto grid aspect-[5/4] w-full max-w-md place-items-center rounded-[2rem] border border-line bg-surface-2 lg:max-w-none">
            <SpotArt name="dial" className="w-[78%]" />
            <Pip mood="happy" className="absolute -bottom-5 -right-2 w-28 sm:w-32" />
          </div>
        </div>
      </section>

      {/* Live readout of this device. */}
      <section id="scan" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-10 sm:px-6">
        <div className="rounded-3xl border border-line bg-surface p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-display text-lg font-bold leading-tight">This device, read just now</p>
              <p className="text-sm text-muted">What your browser reports about this machine. It never leaves this tab.</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ok-soft px-3 py-1 text-xs font-semibold text-ok"><span className="size-1.5 animate-pulse rounded-full bg-ok" />live</span>
          </div>
          <QuickScan />
          <LiveTrace className="mt-4" />
        </div>
      </section>

      {/* Numbers. */}
      <section aria-label="What's inside" className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4 lg:grid-cols-7">
          {[
            [String(TOOLS.length), "tools"],
            [String(CPUS.length), "CPUs"],
            [String(GPUS.length), "graphics cards"],
            [String(CONSOLES.length), "consoles"],
            [String(GAMES.length), "games"],
            [String(allPosts.length), "guides"],
            ["0", "bytes uploaded"],
          ].map(([n, l]) => (
            <li key={l} className="bg-surface px-4 py-4">
              <p className="font-display text-2xl font-extrabold">{n}</p>
              <p className="text-sm text-muted">{l}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* What do you want to know: six equal cards that reflow from 1 to 2 to 3 columns. */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <h2 className="text-3xl sm:text-4xl">What do you want to find out?</h2>
        <p className="mt-3 max-w-xl text-muted">Pick a question. Each one opens a tool that answers it in your browser.</p>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { href: "/benchmarks/", art: "dial", title: "How fast is it, really?", text: "CPU, GPU, RAM and disk benchmarks, plus stress tests that show throttling." },
            { href: "/screen-test/", art: "pixels", title: "Is my screen OK?", text: "Dead pixels, yellow tint, backlight bleed, ghosting, banding and burn-in." },
            { href: "/compare/", art: "versus", title: "Which chip wins?", text: `${CPUS.length} CPUs and ${GPUS.length} GPUs side by side, plus ${CONSOLES.length} consoles.` },
            { href: "/fps-calculator/", art: "calculator", title: "What FPS will I get?", text: "Frame times, 1% lows and what a new resolution does to your frame rate." },
            { href: "/upgrade-advisor/", art: "chip", title: "What should I upgrade?", text: "Tell it your goal and it ranks storage, RAM, graphics and CPU." },
            { href: "/can-my-gpu-run/", art: "gpu", title: "Can it run this game?", text: "Your graphics card against each game's official requirements." },
          ].map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-0.5 hover:border-ink">
                <div className="grid h-44 place-items-center bg-surface-2 px-6">
                  <SpotArt name={c.art as SpotName} className="h-36 w-auto max-w-full" />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold group-hover:text-accent">{c.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{c.text}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Game wall. */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl">Can your PC run it?</h2>
            <p className="mt-3 max-w-xl text-muted">Pick a game to see its official minimum and recommended requirements next to your graphics card. Requirements come from each game&apos;s own store page.</p>
          </div>
          <Link href="/can-my-gpu-run/" className="rounded-xl border border-line px-4 py-2 text-sm font-bold hover:border-ink">All {GAMES.length} games</Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {wall.map((g) => (
            <li key={g.slug}>
              <Link href={`/can-my-gpu-run/${g.slug}/`} className="group block">
                <div className="overflow-hidden rounded-2xl border border-line transition-transform group-hover:-translate-y-0.5">
                  <GameArt appId={g.steamAppId} slug={g.slug} title={g.name} />
                </div>
                <p className="mt-2.5 font-semibold leading-snug group-hover:text-accent">{g.name} system requirements</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Report. */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <h2 className="text-3xl sm:text-4xl">Your report, in plain English</h2>
        <p className="mt-3 max-w-xl text-muted">Copy it, share a link, save it as an image, or print it. Scores explain how they are worked out.</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <FullReport />
          <ScoreCard />
        </div>
      </section>

      {/* Parts list: every tool. */}
      <section id="tools" className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-20 sm:px-6">
        <h2 className="text-3xl sm:text-4xl">Every tool, on one shelf</h2>
        <p className="mt-3 max-w-2xl text-muted">All of them work in the browser. A few ask for camera, microphone or full-screen permission first.</p>
        <div className="mt-8 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {cats.map((c) => (
            <div key={c}>
              <h3 className="mb-1 border-b border-line pb-2 text-base font-extrabold">{CATEGORY_LABELS[c]}</h3>
              <ul>
                {TOOLS.filter((t) => t.category === c).map((t) => (
                  <li key={t.path} className="border-b border-line">
                    <Link href={t.path} className="group flex items-center gap-2.5 py-2">
                      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-surface-2 text-accent group-hover:bg-signal group-hover:text-signal-ink">
                        <Icon name={t.icon} className="size-4" />
                      </span>
                      <span className="text-[0.95rem] font-medium group-hover:underline">{t.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="mb-1 border-b border-line pb-2 text-base font-extrabold">Hardware data</h3>
            <ul>
              {[
                ["/compare/", "Compare CPUs & GPUs", "scale"],
                ["/cpu/", "CPU database", "cpu"],
                ["/gpu/", "GPU database", "layers"],
                ["/consoles/", "Console specs", "gamepad"],
                ["/can-my-gpu-run/", "Can my GPU run it?", "zap"],
              ].map(([href, name, icon]) => (
                <li key={href} className="border-b border-line">
                  <Link href={href} className="group flex items-center gap-2.5 py-2">
                    <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-surface-2 text-accent group-hover:bg-signal group-hover:text-signal-ink">
                      <Icon name={icon} className="size-4" />
                    </span>
                    <span className="text-[0.95rem] font-medium group-hover:underline">{name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Guides. */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl">Guides worth reading</h2>
            <Link href="/blog/" className="rounded-xl border border-line px-4 py-2 text-sm font-bold hover:border-ink">All {allPosts.length} guides</Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {featured.map((p, i) => (
              <Link key={p.slug} href={`/blog/${p.slug}/`} className={`group block ${i === 0 ? "md:col-span-2 md:grid md:grid-cols-[1.2fr_1fr] md:items-center md:gap-8" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt="" width={1600} height={900} loading="lazy" className="aspect-[16/9] w-full rounded-2xl border border-line object-cover" />
                <div className={i === 0 ? "py-2 md:self-center" : "pt-3"}>
                  <p className="text-sm font-semibold text-accent">{p.category}</p>
                  <h3 className={`mt-1 font-extrabold group-hover:underline ${i === 0 ? "text-2xl lg:text-3xl" : "text-xl"}`}>{p.title}</h3>
                  <p className="mt-2 text-muted">{p.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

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
              <details key={f.q} className="group rounded-2xl border border-line bg-surface px-4 py-3">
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
          <p className="mb-3 font-display text-sm font-extrabold">Latest guides</p>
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
