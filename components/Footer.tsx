import Link from "next/link";
import { TOOLS, CATEGORY_LABELS, CONTACT_EMAIL, type ToolCategory } from "@/lib/site";

const GROUPS: ToolCategory[][] = [["system", "benchmark"], ["display"], ["hardware", "input"], ["network", "privacy"]];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {GROUPS.map((g, i) => (
            <div key={i} className="space-y-6">
              {g.map((c) => (
                <div key={c}>
                  <p className="mb-2 text-sm font-semibold">{CATEGORY_LABELS[c]}</p>
                  <ul className="space-y-1.5 text-sm">
                    {TOOLS.filter((t) => t.category === c).map((t) => (
                      <li key={t.path}><Link className="text-muted hover:text-ink" href={t.path}>{t.name}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
          <div className="space-y-6">
            <div>
              <p className="mb-2 text-sm font-semibold">Hardware data</p>
              <ul className="space-y-1.5 text-sm">
                <li><Link className="text-muted hover:text-ink" href="/cpu/">CPU database</Link></li>
                <li><Link className="text-muted hover:text-ink" href="/gpu/">GPU database</Link></li>
                <li><Link className="text-muted hover:text-ink" href="/compare/">Compare CPUs &amp; GPUs</Link></li>
                <li><Link className="text-muted hover:text-ink" href="/consoles/">Console specs</Link></li>
                <li><Link className="text-muted hover:text-ink" href="/can-my-gpu-run/">Can my GPU run it?</Link></li>
              </ul>
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold">InspectMyPC</p>
              <ul className="space-y-1.5 text-sm">
                <li><Link className="text-muted hover:text-ink" href="/blog/">Guides</Link></li>
                <li><Link className="text-muted hover:text-ink" href="/about/">About</Link></li>
                <li><Link className="text-muted hover:text-ink" href="/contact/">Contact</Link></li>
                <li><Link className="text-muted hover:text-ink" href="/privacy/">Privacy</Link></li>
                <li><Link className="text-muted hover:text-ink" href="/terms/">Terms</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-5 text-xs text-muted sm:px-6">
          <p>© {new Date().getFullYear()} InspectMyPC. Tests run in your browser; readings stay on your device.</p>
          <a className="hover:text-ink" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </div>
    </footer>
  );
}
