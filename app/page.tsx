import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import ReportShowcase from "@/components/ReportShowcase";
import { pageMeta, faqLd, webAppLd } from "@/lib/seo";
import { TOOLS, CATEGORY_LABELS, type ToolCategory } from "@/lib/site";
import { getPublishedPosts } from "@/lib/blog";
import LiveBento from "@/components/LiveBento";
import HeroDevice from "@/components/HeroDevice";
import GameSearch from "@/components/GameSearch";
import Pip from "@/components/art/Pip";
import SpotArt, { type SpotName } from "@/components/art/SpotArt";
import GameArt from "@/components/GameArt";
import ToolShelf, { type ShelfTool, type ShelfGroup } from "@/components/ToolShelf";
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
  const gameOptions = GAMES.map((g) => ({ slug: g.slug, name: g.name }));
  const POPULAR = ["Cyberpunk 2077", "Counter-Strike 2", "Baldur's Gate 3", "Elden Ring", "Fortnite", "Apex Legends", "Helldivers 2", "Forza Horizon 5", "Red Dead Redemption 2", "Grand Theft Auto V", "Valorant", "Palworld"];
  const benchTools = TOOLS.filter((t) => t.category === "benchmark").slice(0, 7);
  const picked = POPULAR.map((n) => GAMES.find((g) => g.name.toLowerCase().includes(n.toLowerCase()))).filter(Boolean) as typeof GAMES;
  const wall = [...picked, ...GAMES.filter((g) => !picked.includes(g))].slice(0, 12);
  const shelf: ShelfTool[] = [
    ...TOOLS.map((t) => ({ path: t.path, name: t.name, blurb: t.blurb, icon: t.icon, group: CATEGORY_LABELS[t.category] })),
    { path: "/compare/", name: "Compare CPUs & GPUs", blurb: "Two chips side by side with specs and scores.", icon: "scale", group: "Hardware data" },
    { path: "/cpu/", name: "CPU database", blurb: `${CPUS.length} processors with specs and benchmark scores.`, icon: "cpu", group: "Hardware data" },
    { path: "/gpu/", name: "GPU database", blurb: `${GPUS.length} graphics cards with specs and scores.`, icon: "layers", group: "Hardware data" },
    { path: "/consoles/", name: "Console specs", blurb: "PS5, Xbox, Switch 2 and more, against PC parts.", icon: "gamepad", group: "Hardware data" },
    { path: "/can-my-gpu-run/", name: "Can my GPU run it?", blurb: `${GAMES.length} games checked against official requirements.`, icon: "zap", group: "Hardware data" },
  ];
  const shelfGroups: ShelfGroup[] = [
    { name: CATEGORY_LABELS.system, short: "System", tagline: "Start here. One scan, a plain-English report and a score for how your PC suits the way you use it.", art: "chip", tone: "signal", icon: "activity" },
    { name: CATEGORY_LABELS.benchmark, short: "Benchmarks", tagline: "Real workloads, stress tests and live graphs, so you see throttling instead of guessing.", art: "dial", tone: "ink", icon: "gauge" },
    { name: CATEGORY_LABELS.hardware, short: "Hardware", tagline: "Find out exactly what is inside: graphics card, WebGPU, memory, battery and sensors.", art: "gpu", tone: "surface", icon: "cpu" },
    { name: CATEGORY_LABELS.display, short: "Display", tagline: "Dead pixels, yellow tint, backlight bleed, ghosting and burn-in, checked full screen.", art: "pixels", tone: "warn", icon: "monitor" },
    { name: CATEGORY_LABELS.input, short: "Audio & input", tagline: "Webcam, microphone, speakers, keyboard, mouse and gamepad, tested before it matters.", art: "keys", tone: "ok", icon: "keyboard" },
    { name: CATEGORY_LABELS.network, short: "Network", tagline: "Speed, ping and jitter, measured from this tab.", art: "wifi", tone: "accent", icon: "wifi" },
    { name: CATEGORY_LABELS.privacy, short: "Privacy", tagline: "See what your browser tells every website, and how unique it makes you.", art: "pip", tone: "surface", icon: "fingerprint" },
    { name: "Hardware data", short: "Data", tagline: "Databases, comparisons, consoles and game requirements, all searchable.", art: "versus", tone: "signal", icon: "scale" },
  ];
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
          <HeroDevice />
        </div>
      </section>

      {/* Live readout of this device, as a glass bento. */}
      <section id="scan" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-12 sm:px-6">
        <LiveBento
          stats={[
            [String(TOOLS.length), "tools"],
            [String(CPUS.length), "CPUs"],
            [String(GPUS.length), "graphics cards"],
            [String(CONSOLES.length), "consoles"],
            [String(GAMES.length), "games"],
            [String(allPosts.length), "guides"],
          ]}
        />
      </section>

      {/* What do you want to know. Desktop: colourful bento. Phones and tablets: stacked cards. */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <h2 className="text-3xl sm:text-4xl">What do you want to find out?</h2>
        <p className="mt-3 max-w-xl text-muted">Pick a question. Each one opens a tool that answers it in your browser.</p>

        <div className="mt-8 hidden gap-4 lg:grid lg:grid-cols-6">
          <Link href="/benchmarks/" className="group relative flex flex-row items-end gap-4 overflow-hidden rounded-3xl bg-signal p-6 text-signal-ink lg:col-span-4">
            <div className="flex-1">
              <h3 className="text-4xl font-extrabold">How fast is it, really?</h3>
              <p className="mt-2 max-w-md text-base/relaxed opacity-90">CPU, GPU, RAM and disk benchmarks plus stress tests that show throttling. Real workloads, honest caveats.</p>
              <ul className="mt-5 flex max-w-lg flex-wrap gap-2">
                {benchTools.map((t) => (
                  <li key={t.path} className="rounded-full border-2 border-signal-ink/80 px-3 py-1 text-sm font-semibold">{t.name}</li>
                ))}
              </ul>
            </div>
            <SpotArt name="dial" className="pointer-events-none -mb-6 -mr-6 w-64 shrink-0 self-end transition-transform duration-300 group-hover:-rotate-3" />
          </Link>
          <Link href="/screen-test/" className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface p-6 lg:col-span-2">
            <h3 className="text-2xl font-extrabold">Is my screen OK?</h3>
            <p className="mt-1 text-sm text-muted">Dead pixels, yellow tint, backlight bleed, ghosting, banding and burn-in.</p>
            <SpotArt name="pixels" className="pointer-events-none -mb-3 -mr-3 mt-4 w-44 self-end transition-transform duration-300 group-hover:scale-105" />
          </Link>
          <Link href="/compare/" className="group relative flex flex-col overflow-hidden rounded-3xl bg-ink p-6 text-bg lg:col-span-2">
            <h3 className="text-2xl font-extrabold">Which chip wins?</h3>
            <p className="mt-1 text-sm opacity-75">{CPUS.length} CPUs and {GPUS.length} GPUs, side by side.</p>
            <SpotArt name="versus" className="pointer-events-none -mb-3 -mr-3 mt-4 w-40 self-end" />
          </Link>
          <Link href="/consoles/" className="group relative flex flex-col overflow-hidden rounded-3xl bg-ok-soft p-6 text-ink lg:col-span-2">
            <h3 className="text-2xl font-extrabold">Console vs PC</h3>
            <p className="mt-1 text-sm text-muted">PS5, Xbox, Switch 2 and more, against your hardware.</p>
            <SpotArt name="console" className="pointer-events-none -mb-3 -mr-3 mt-4 w-40 self-end" />
          </Link>
          <Link href="/fps-calculator/" className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface-2 p-6 lg:col-span-2">
            <h3 className="text-2xl font-extrabold">FPS calculator</h3>
            <p className="mt-1 text-sm text-muted">Frame times, 1% lows and what a new resolution does to your frame rate.</p>
            <SpotArt name="calculator" className="pointer-events-none -mb-3 -mr-3 mt-4 w-40 self-end" />
          </Link>
          <Link href="/upgrade-advisor/" className="group relative flex flex-row items-end overflow-hidden rounded-3xl border border-line bg-surface p-6 lg:col-span-3">
            <div className="flex-1">
              <h3 className="text-2xl font-extrabold">What should I upgrade?</h3>
              <p className="mt-1 max-w-xs text-sm text-muted">Tell it your goal and it ranks storage, RAM, graphics and CPU.</p>
            </div>
            <SpotArt name="chip" className="pointer-events-none -mb-3 -mr-3 mt-4 w-40 shrink-0 self-end" />
          </Link>
          <Link href="/can-my-gpu-run/" className="group relative flex flex-row items-end overflow-hidden rounded-3xl bg-warn-soft p-6 text-ink lg:col-span-3">
            <div className="flex-1">
              <h3 className="text-2xl font-extrabold">Can it run this game?</h3>
              <p className="mt-1 max-w-xs text-sm text-muted">Your graphics card against official requirements.</p>
            </div>
            <SpotArt name="gpu" className="pointer-events-none -mb-3 -mr-3 mt-4 w-40 shrink-0 self-end" />
          </Link>
        </div>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:hidden">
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
        <div className="mt-8">
          <ReportShowcase />
        </div>
      </section>

      {/* Every tool: filterable grid. */}
      <section id="tools" className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-20 sm:px-6">
        <h2 className="text-center text-3xl sm:text-5xl">Explore every tool.</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-muted">{TOOLS.length} tools in {cats.length + 1} families, all running in your browser. A few ask for camera, microphone or full-screen permission first.</p>
        <div className="mt-8">
          <ToolShelf tools={shelf} groups={shelfGroups} />
        </div>
      </section>

      {/* Guides: one lead story, two side stories, three more underneath. Every cell is filled. */}
      {allPosts.length >= 6 && (
        <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl">Guides worth reading</h2>
              <p className="mt-3 max-w-xl text-muted">Plain-English walkthroughs for checking, fixing and upgrading your PC.</p>
            </div>
            <Link href="/blog/" className="rounded-xl border border-line bg-surface px-4 py-2 text-sm font-semibold hover:border-ink">All {allPosts.length} guides</Link>
          </div>
          <div className="mt-8 grid gap-5 lg:grid-cols-12">
            <Link href={`/blog/${allPosts[0].slug}/`} className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface lg:col-span-7">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={allPosts[0].image} alt="" width={1600} height={900} className="aspect-[16/9] w-full object-cover" />
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-sm font-semibold text-accent">{allPosts[0].category}</p>
                <h3 className="mt-1 text-2xl font-extrabold leading-tight group-hover:text-accent sm:text-3xl">{allPosts[0].title}</h3>
                <p className="mt-2 line-clamp-3 text-muted">{allPosts[0].description}</p>
              </div>
            </Link>
            <div className="grid gap-5 lg:col-span-5 lg:grid-rows-2">
              {allPosts.slice(1, 3).map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}/`} className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface sm:flex-row lg:flex-col xl:flex-row">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt="" width={1600} height={900} loading="lazy" className="aspect-[16/9] w-full object-cover sm:w-2/5 sm:aspect-auto lg:aspect-[16/9] lg:w-full xl:aspect-auto xl:w-2/5" />
                  <div className="flex flex-1 flex-col justify-center p-5">
                    <p className="text-sm font-semibold text-accent">{p.category}</p>
                    <h3 className="mt-1 text-lg font-bold leading-snug group-hover:text-accent">{p.title}</h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-muted">{p.description}</p>
                  </div>
                </Link>
              ))}
            </div>
            {allPosts.slice(3, 6).map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}/`} className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface lg:col-span-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt="" width={1600} height={900} loading="lazy" className="aspect-[16/9] w-full object-cover" />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-sm font-semibold text-accent">{p.category}</p>
                  <h3 className="mt-1 text-lg font-bold leading-snug group-hover:text-accent">{p.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-muted">{p.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* What this check can and can't see: intro left, six fact cards right. */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="text-3xl sm:text-4xl">What this check can and can&apos;t see</h2>
            <p className="mt-4 leading-relaxed text-muted">
              When the page loads, your browser answers a handful of standard questions that every website is allowed to ask.
              InspectMyPC turns those answers into a readable report. The work happens in your browser tab; the readings are not uploaded.
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              Browsers deliberately hide some details to make people harder to track. Where one is hidden, the report says so instead of guessing.
            </p>
            <Link href="/check-my-pc/" className="btn-signal mt-6 inline-flex rounded-xl px-5 py-3 font-bold">Scan this PC</Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              ["cpu", "CPU", "You get the thread count (for example 12 on a 6-core, 12-thread chip), not the model name or clock speed."],
              ["memory-stick", "RAM", "Chromium rounds memory down to 0.25, 0.5, 1, 2, 4 or 8 GB and never reports more than 8. Firefox and Safari report nothing."],
              ["box", "GPU", "Usually the real model name, but Safari and some privacy settings show a generic label, and laptops often show the integrated chip."],
              ["hard-drive", "Storage", "The browser reports how much it would let a website store, not the size of your drive."],
              ["monitor", "Screen", "Resolution, pixel density and colour depth are all readable, so the screen tools can be precise."],
              ["fingerprint", "Not visible at all", "TPM, Secure Boot, motherboard, drive health, temperatures and exact RAM speed need the operating system's own tools."],
            ].map(([icon, title, text]) => (
              <li key={title} className="rounded-2xl border border-line bg-surface p-5">
                <span className="grid size-10 place-items-center rounded-xl bg-surface-2 text-accent"><Icon name={icon} className="size-5" /></span>
                <h3 className="mt-3 text-lg font-bold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How scores work. */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <div className="grid gap-8 rounded-3xl border border-line bg-surface p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <h2 className="text-3xl sm:text-4xl">How to read the device scores</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Scores combine three inputs on a 0 to 100 scale. Each use-case score weights them differently, and the weights are printed under every bar.
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              Treat them as a quick sanity check: a 35 in Gaming on a thin-and-light laptop is expected, and a high Developer score tells you thread count and memory aren&apos;t the bottleneck.
              For measured numbers, the <Link href="/check-my-pc-performance/" className="text-accent underline">performance test</Link> runs real CPU and GPU workloads for about 20 seconds.
            </p>
          </div>
          <ul className="grid content-start gap-3">
            {[
              ["CPU threads", "4 threads is about 50, 16 threads is about 94."],
              ["Browser RAM", "8 GB (meaning 8 GB or more) is the top value, at 85."],
              ["GPU compute", "From our GPU database on a log scale: four times the compute adds 25 points."],
            ].map(([t, d]) => (
              <li key={t} className="rounded-2xl bg-surface-2 p-4">
                <p className="font-bold">{t}</p>
                <p className="mt-0.5 text-sm text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who uses it. */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <h2 className="text-3xl sm:text-4xl">Who uses a browser-based PC check</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["gamepad", "Before buying a game", "Confirm your GPU and memory, then compare with the publisher's requirements.", "/can-my-gpu-run/", "Can my GPU run it?"],
            ["smartphone", "Remote help", "Ask someone to open the page and press Copy report, instead of walking them through dxdiag by phone.", "/check-my-pc/", "Open the report"],
            ["monitor", "Buying used", "Run the dead pixel, keyboard and battery checks on the spot before you pay.", "/dead-pixel-test/", "Dead pixel test"],
            ["camera", "Before a call or exam", "Check the webcam, microphone and connection a minute before you join.", "/webcam-test/", "Webcam test"],
          ].map(([icon, title, text, href, cta]) => (
            <li key={title} className="flex flex-col rounded-2xl border border-line bg-surface p-5">
              <span className="grid size-10 place-items-center rounded-xl bg-signal text-signal-ink"><Icon name={icon} className="size-5" /></span>
              <h3 className="mt-3 text-lg font-bold">{title}</h3>
              <p className="mt-1 flex-1 text-sm leading-relaxed text-muted">{text}</p>
              <Link href={href} className="mt-4 text-sm font-semibold text-accent hover:underline">{cta}</Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Privacy band. */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <div className="grid items-center gap-6 rounded-3xl bg-signal p-6 text-signal-ink sm:p-10 md:grid-cols-[auto_minmax(0,1fr)]">
          <Pip mood="wow" className="w-24 sm:w-32" />
          <div>
            <h2 className="text-3xl sm:text-4xl">Your readings stay in your tab.</h2>
            <p className="mt-3 max-w-3xl leading-relaxed opacity-90">
              Device readings are computed and displayed locally. Camera and microphone streams stay in the page and stop when you leave it.
              The internet speed test is the one tool that transfers data, to Cloudflare&apos;s public speed-test servers, and only when you press Start.
              We use Google Analytics to count page views. Details are in the <Link href="/privacy/" className="font-semibold underline">privacy policy</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ with a useful sidebar. */}
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-20 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
          <div>
            <h2 id="faq" className="text-3xl sm:text-4xl">Frequently asked questions</h2>
            <div className="mt-8 space-y-3">
              {FAQS.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-line bg-surface px-5 py-4 open:border-ink/40">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-2 text-accent transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-line bg-surface p-5">
              <div className="flex items-center gap-3">
                <Pip mood="happy" className="size-14 shrink-0" />
                <div>
                  <p className="font-display text-lg font-bold leading-tight">Ready to look?</p>
                  <p className="text-sm text-muted">Takes about five seconds.</p>
                </div>
              </div>
              <Link href="/check-my-pc/" className="btn-signal mt-4 flex justify-center rounded-xl px-5 py-3 font-bold">Scan this PC</Link>
            </div>
            <div className="rounded-3xl border border-line bg-surface p-5">
              <p className="font-display text-lg font-bold">Latest guides</p>
              <ul className="mt-3 divide-y divide-line">
                {posts.slice(0, 5).map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}/`} className="group flex items-center gap-3 py-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.image} alt="" width={160} height={90} loading="lazy" className="aspect-[16/9] w-20 shrink-0 rounded-lg object-cover" />
                      <span className="text-sm font-medium leading-snug group-hover:text-accent">{p.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/blog/" className="mt-2 inline-block text-sm font-semibold text-accent hover:underline">All guides</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
