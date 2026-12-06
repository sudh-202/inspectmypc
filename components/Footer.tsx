import Link from "next/link";
import Logo from "./Logo";
import Pip from "./art/Pip";
import ThemeToggle from "./ThemeToggle";
import { TOOLS, CATEGORY_LABELS, CONTACT_EMAIL, type ToolCategory } from "@/lib/site";

const GROUPS: ToolCategory[][] = [["system", "benchmark"], ["display"], ["hardware", "input"], ["network", "privacy"]];

const head = "mb-2 font-display text-sm font-extrabold [font-stretch:125%]";
const link = "text-muted hover:text-ink hover:underline";

export default function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-ink bg-surface">
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <div className="mb-12 flex flex-wrap items-center gap-6 rounded-3xl bg-ink p-6 text-bg sm:p-8">
          <Pip mood="wow" className="size-20 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">Curious what&apos;s inside your PC?</p>
            <p className="mt-1 max-w-xl text-sm opacity-75">Ten seconds, no download, nothing uploaded. Pip will read what your browser can see.</p>
          </div>
          <Link href="/check-my-pc/" className="btn-signal rounded-xl px-6 py-3 text-base font-bold">Scan this PC</Link>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {GROUPS.map((g, i) => (
            <div key={i} className="space-y-6">
              {g.map((c) => (
                <div key={c}>
                  <p className={head}>{CATEGORY_LABELS[c]}</p>
                  <ul className="space-y-1.5 text-sm">
                    {TOOLS.filter((t) => t.category === c).map((t) => (
                      <li key={t.path}><Link className={link} href={t.path}>{t.name}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
          <div className="space-y-6">
            <div>
              <p className={head}>Hardware data</p>
              <ul className="space-y-1.5 text-sm">
                <li><Link className={link} href="/cpu/">CPU database</Link></li>
                <li><Link className={link} href="/gpu/">GPU database</Link></li>
                <li><Link className={link} href="/compare/">Compare CPUs &amp; GPUs</Link></li>
                <li><Link className={link} href="/consoles/">Console specs</Link></li>
                <li><Link className={link} href="/can-my-gpu-run/">Can my GPU run it?</Link></li>
              </ul>
            </div>
            <div>
              <p className={head}>InspectMyPC</p>
              <ul className="space-y-1.5 text-sm">
                <li><Link className={link} href="/blog/">Guides</Link></li>
                <li><Link className={link} href="/about/">About</Link></li>
                <li><Link className={link} href="/contact/">Contact</Link></li>
                <li><Link className={link} href="/privacy/">Privacy</Link></li>
                <li><Link className={link} href="/terms/">Terms</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="ruler mt-12" />
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-6 text-xs text-muted sm:px-6">
        <p className="flex items-center gap-2"><Logo className="size-5" /> © {new Date().getFullYear()} InspectMyPC. Tests run in your browser; readings stay on your device.</p>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <a className="hover:text-ink" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </div>
    </footer>
  );
}
