import Link from "next/link";
import Logo from "./Logo";
import Icon from "./Icon";
import { TOOLS, CATEGORY_LABELS, type ToolCategory } from "@/lib/site";

const NAV = [
  { href: "/benchmarks/", label: "Benchmarks" },
  { href: "/screen-test/", label: "Screen tests" },
  { href: "/compare/", label: "Compare CPUs & GPUs" },
  { href: "/blog/", label: "Guides" },
];

const DATA = [
  { href: "/cpu/", label: "CPU database" },
  { href: "/gpu/", label: "GPU database" },
  { href: "/compare/", label: "Compare CPUs & GPUs" },
  { href: "/consoles/", label: "Console specs" },
  { href: "/can-my-gpu-run/", label: "Can my GPU run it?" },
];

export default function Header() {
  const cats = Object.keys(CATEGORY_LABELS) as ToolCategory[];
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/80">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-ink">
          <Logo className="size-7 text-ink" />
          <span>InspectMyPC</span>
        </Link>
        <nav aria-label="Main" className="ml-auto hidden items-center gap-0.5 lg:flex">
          <details className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-1 rounded-md px-3 py-1.5 text-sm text-muted hover:bg-surface-2 hover:text-ink [&::-webkit-details-marker]:hidden">
              All tools
              <svg viewBox="0 0 12 12" className="size-3 transition-transform group-open:rotate-180" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
            </summary>
            <div className="absolute right-0 top-10 w-[860px] max-w-[92vw] rounded-xl border border-line bg-surface p-5 shadow-[0_18px_50px_-18px_rgba(15,23,32,0.35)]">
              <div className="grid grid-cols-3 gap-x-6 gap-y-5">
                {cats.map((c) => (
                  <div key={c}>
                    <p className="mb-1.5 text-xs font-medium text-muted">{CATEGORY_LABELS[c]}</p>
                    <ul>
                      {TOOLS.filter((t) => t.category === c).map((t) => (
                        <li key={t.path}>
                          <Link href={t.path} className="flex items-center gap-2 rounded-md px-2 py-1 text-sm hover:bg-surface-2">
                            <Icon name={t.icon} className="size-4 shrink-0 text-accent" />
                            {t.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div>
                  <p className="mb-1.5 text-xs font-medium text-muted">Hardware data</p>
                  <ul>
                    {DATA.map((d) => (
                      <li key={d.href + d.label}>
                        <Link href={d.href} className="flex items-center gap-2 rounded-md px-2 py-1 text-sm hover:bg-surface-2">
                          <Icon name="scale" className="size-4 shrink-0 text-accent" />
                          {d.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </details>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-md px-3 py-1.5 text-sm text-muted hover:bg-surface-2 hover:text-ink">
              {n.label}
            </Link>
          ))}
          <Link href="/check-my-pc/" className="ml-2 rounded-md bg-ink px-3.5 py-1.5 text-sm font-medium text-bg hover:opacity-90">
            Check my PC
          </Link>
        </nav>
        <details className="relative ml-auto lg:hidden">
          <summary className="cursor-pointer list-none rounded-md border border-line bg-surface px-3 py-1.5 text-sm [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <div className="absolute right-0 top-11 max-h-[78vh] w-[min(90vw,360px)] overflow-y-auto rounded-xl border border-line bg-surface p-3 shadow-xl">
            <ul className="mb-2 border-b border-line pb-2">
              <li><Link href="/check-my-pc/" className="block rounded-md px-2 py-2 text-sm font-medium hover:bg-surface-2">Check my PC</Link></li>
              {[...NAV, ...DATA.filter((d) => !NAV.some((n) => n.href === d.href))].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="block rounded-md px-2 py-2 text-sm font-medium hover:bg-surface-2">{n.label}</Link>
                </li>
              ))}
            </ul>
            {cats.map((c) => (
              <div key={c} className="mb-2">
                <p className="px-2 pt-1 text-xs text-muted">{CATEGORY_LABELS[c]}</p>
                <ul>
                  {TOOLS.filter((t) => t.category === c).map((t) => (
                    <li key={t.path}>
                      <Link href={t.path} className="block rounded-md px-2 py-1.5 text-sm hover:bg-surface-2">{t.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      </div>
    </header>
  );
}
