import Link from "next/link";
import Logo from "./Logo";
import Icon from "./Icon";
import { TOOLS, CATEGORY_LABELS, type ToolCategory } from "@/lib/site";

const NAV = [
  { href: "/check-my-pc/", label: "Check my PC" },
  { href: "/gpu/", label: "GPU database" },
  { href: "/can-my-gpu-run/", label: "Can my GPU run it?" },
  { href: "/blog/", label: "Guides" },
];

export default function Header() {
  const cats = Object.keys(CATEGORY_LABELS) as ToolCategory[];
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/75">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-ink">
          <Logo className="size-7 text-ink" />
          <span>InspectMyPC</span>
        </Link>
        <nav aria-label="Main" className="ml-auto hidden items-center gap-1 md:flex">
          <details className="group relative">
            <summary className="cursor-pointer list-none rounded-md px-3 py-1.5 text-sm text-muted hover:bg-surface-2 hover:text-ink [&::-webkit-details-marker]:hidden">
              All tools
            </summary>
            <div className="absolute right-0 top-10 w-[640px] rounded-xl border border-line bg-surface p-4 shadow-xl">
              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                {cats.map((c) => (
                  <div key={c}>
                    <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted">{CATEGORY_LABELS[c]}</p>
                    <ul>
                      {TOOLS.filter((t) => t.category === c).map((t) => (
                        <li key={t.path}>
                          <Link href={t.path} className="flex items-center gap-2 rounded-md px-2 py-1 text-sm hover:bg-surface-2">
                            <Icon name={t.icon} className="size-4 text-accent" />
                            {t.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </details>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-md px-3 py-1.5 text-sm text-muted hover:bg-surface-2 hover:text-ink">
              {n.label}
            </Link>
          ))}
        </nav>
        <details className="relative ml-auto md:hidden">
          <summary className="cursor-pointer list-none rounded-md border border-line px-3 py-1.5 text-sm [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <div className="absolute right-0 top-11 max-h-[75vh] w-[min(88vw,340px)] overflow-y-auto rounded-xl border border-line bg-surface p-3 shadow-xl">
            <ul className="mb-2 border-b border-line pb-2">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="block rounded-md px-2 py-2 text-sm font-medium hover:bg-surface-2">{n.label}</Link>
                </li>
              ))}
            </ul>
            {cats.map((c) => (
              <div key={c} className="mb-2">
                <p className="px-2 pt-1 text-xs uppercase tracking-wide text-muted">{CATEGORY_LABELS[c]}</p>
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
