import Link from "next/link";
import { TOOLS, CONTACT_EMAIL } from "@/lib/site";

export default function Footer() {
  const half = Math.ceil(TOOLS.length / 2);
  return (
    <footer className="mt-20 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <p className="font-semibold">InspectMyPC</p>
          <p className="mt-2 text-sm text-muted">
            Free device checks that run in your browser. Readings stay on your device.
          </p>
          <p className="mt-3 text-sm text-muted">
            <a className="hover:text-ink" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </div>
        {[TOOLS.slice(0, half), TOOLS.slice(half)].map((col, i) => (
          <ul key={i} className="space-y-1.5 text-sm">
            {col.map((t) => (
              <li key={t.path}><Link className="text-muted hover:text-ink" href={t.path}>{t.name}</Link></li>
            ))}
          </ul>
        ))}
        <ul className="space-y-1.5 text-sm">
          <li><Link className="text-muted hover:text-ink" href="/gpu/">GPU database</Link></li>
          <li><Link className="text-muted hover:text-ink" href="/can-my-gpu-run/">Can my GPU run it?</Link></li>
          <li><Link className="text-muted hover:text-ink" href="/blog/">Guides</Link></li>
          <li><Link className="text-muted hover:text-ink" href="/about/">About</Link></li>
          <li><Link className="text-muted hover:text-ink" href="/contact/">Contact</Link></li>
          <li><Link className="text-muted hover:text-ink" href="/privacy/">Privacy</Link></li>
          <li><Link className="text-muted hover:text-ink" href="/terms/">Terms</Link></li>
        </ul>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-muted sm:px-6">
          © {new Date().getFullYear()} InspectMyPC. Browser readings are estimates limited by what your browser exposes.
        </p>
      </div>
    </footer>
  );
}
