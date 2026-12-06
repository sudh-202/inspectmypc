import Link from "next/link";
import Logo from "./Logo";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";
import { TOOLS, CATEGORY_LABELS, type ToolCategory } from "@/lib/site";

const NAV = [
  { href: "/benchmarks/", label: "Benchmarks" },
  { href: "/screen-test/", label: "Screen tests" },
  { href: "/compare/", label: "Compare" },
  { href: "/can-my-gpu-run/", label: "Games" },
  { href: "/blog/", label: "Guides" },
];

const DATA = [
  { href: "/cpu/", label: "CPU database", icon: "cpu" },
  { href: "/gpu/", label: "GPU database", icon: "layers" },
  { href: "/compare/", label: "Compare CPUs & GPUs", icon: "scale" },
  { href: "/consoles/", label: "Console specs", icon: "gamepad" },
  { href: "/can-my-gpu-run/", label: "Can my GPU run it?", icon: "zap" },
];

const summaryCls =
  "flex cursor-pointer list-none items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium text-ink/80 hover:bg-surface-2 hover:text-ink [&::-webkit-details-marker]:hidden";

export default function Header() {
  const cats = Object.keys(CATEGORY_LABELS) as ToolCategory[];
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur supports-[backdrop-filter]:bg-bg/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5 text-ink" aria-label="InspectMyPC home">
          <Logo className="size-9 transition-transform group-hover:-rotate-6" />
          <span className="font-display text-[1.15rem] font-extrabold leading-none tracking-tight [font-stretch:125%]">
            Inspect<span className="text-accent">My</span>PC
          </span>
        </Link>

        <nav aria-label="Main" className="ml-6 hidden items-center gap-0.5 lg:flex">
          <details className="group">
            <summary className={summaryCls}>
              All tools
              <svg viewBox="0 0 12 12" className="size-3 transition-transform group-open:rotate-180" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
            </summary>
            <div className="absolute inset-x-0 top-full border-b border-line bg-surface shadow-[0_30px_50px_-30px_rgba(0,0,0,0.45)]">
              <div className="mx-auto grid max-w-7xl grid-cols-[15rem_1fr] gap-8 px-6 py-7">
                <div className="rounded-2xl bg-ink p-5 text-bg">
                  <p className="font-display text-xl font-extrabold leading-tight">Not sure where to start?</p>
                  <p className="mt-2 text-sm opacity-80">Scan this PC and get a plain-English report in about ten seconds. Nothing leaves your browser.</p>
                  <Link href="/check-my-pc/" className="btn-signal mt-4 inline-flex rounded-xl px-4 py-2 text-sm font-bold">Scan this PC</Link>
                </div>
                <div className="grid grid-cols-4 gap-x-6 gap-y-5">
                  {cats.map((c) => (
                    <div key={c}>
                      <p className="mb-1.5 font-display text-xs font-bold text-muted [font-stretch:125%]">{CATEGORY_LABELS[c]}</p>
                      <ul>
                        {TOOLS.filter((t) => t.category === c).map((t) => (
                          <li key={t.path}>
                            <Link href={t.path} className="flex items-center gap-2 rounded-lg px-2 py-1 text-sm hover:bg-surface-2">
                              <Icon name={t.icon} className="size-4 shrink-0 text-accent" />
                              {t.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <div>
                    <p className="mb-1.5 font-display text-xs font-bold text-muted [font-stretch:125%]">Hardware data</p>
                    <ul>
                      {DATA.map((d) => (
                        <li key={d.href + d.label}>
                          <Link href={d.href} className="flex items-center gap-2 rounded-lg px-2 py-1 text-sm hover:bg-surface-2">
                            <Icon name={d.icon} className="size-4 shrink-0 text-accent" />
                            {d.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </details>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-full px-3.5 py-1.5 text-sm font-medium text-ink/80 hover:bg-surface-2 hover:text-ink">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2.5">
          <ThemeToggle className="hidden sm:inline-flex" />
          <Link href="/check-my-pc/" className="btn-signal hidden rounded-xl px-4 py-2 text-sm font-bold sm:inline-flex">
            Scan this PC
          </Link>
          <details className="relative lg:hidden">
            <summary className="cursor-pointer list-none rounded-xl border border-line bg-surface px-3.5 py-2 text-sm font-semibold [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <div className="absolute right-0 top-12 max-h-[78vh] w-[min(92vw,380px)] overflow-y-auto rounded-2xl border border-line bg-surface p-3 shadow-bench">
              <div className="mb-2 flex items-center justify-between rounded-xl bg-surface-2 px-3 py-2">
                <span className="text-sm text-muted">Theme</span>
                <ThemeToggle />
              </div>
              <ul className="mb-2 border-b border-line pb-2">
                <li><Link href="/check-my-pc/" className="btn-signal mb-1 block rounded-xl px-3 py-2.5 text-center text-sm font-bold">Scan this PC</Link></li>
                {[...NAV, ...DATA.filter((d) => !NAV.some((n) => n.href === d.href))].map((n) => (
                  <li key={n.href + n.label}>
                    <Link href={n.href} className="block rounded-lg px-2 py-2 text-sm font-medium hover:bg-surface-2">{n.label}</Link>
                  </li>
                ))}
              </ul>
              {cats.map((c) => (
                <div key={c} className="mb-2">
                  <p className="px-2 pt-1 text-xs font-semibold text-muted">{CATEGORY_LABELS[c]}</p>
                  <ul>
                    {TOOLS.filter((t) => t.category === c).map((t) => (
                      <li key={t.path}>
                        <Link href={t.path} className="block rounded-lg px-2 py-1.5 text-sm hover:bg-surface-2">{t.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
