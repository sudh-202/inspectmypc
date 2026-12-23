import Link from "@/components/Link";
import { ChevronDown, ScanSearch } from "lucide-react";
import BackToTop from "./BackToTop";
import Logo from "./Logo";
import Pip from "./art/Pip";
import ThemeToggle from "./ThemeToggle";
import { TOOLS, CATEGORY_LABELS, CONTACT_EMAIL, type ToolCategory } from "@/lib/site";

type FooterLink = { href: string; label: string };
type Section = { key: string; title: string; links: FooterLink[] };

const toolSection = (c: ToolCategory): Section => ({
  key: c,
  title: CATEGORY_LABELS[c],
  links: TOOLS.filter((t) => t.category === c).map((t) => ({ href: t.path, label: t.name })),
});

const HARDWARE: Section = {
  key: "hardware-data",
  title: "Hardware data",
  links: [
    { href: "/cpu/", label: "CPU database" },
    { href: "/gpu/", label: "GPU database" },
    { href: "/compare/", label: "Compare CPUs & GPUs" },
    { href: "/consoles/", label: "Console specs" },
    { href: "/can-my-gpu-run/", label: "Can my GPU run it?" },
  ],
};

const SITE: Section = {
  key: "site",
  title: "InspectMyPC",
  links: [
    { href: "/blog/", label: "Guides" },
    { href: "/about/", label: "About" },
    { href: "/contact/", label: "Contact" },
    { href: "/privacy/", label: "Privacy" },
    { href: "/terms/", label: "Terms" },
  ],
};

/** Desktop columns: each inner array stacks its sections in one column. */
const COLUMNS: Section[][] = [
  [toolSection("system"), toolSection("benchmark")],
  [toolSection("display")],
  [toolSection("hardware"), toolSection("input")],
  [toolSection("network"), toolSection("privacy")],
  [HARDWARE, SITE],
];
/** Mobile accordion order: same sections, one list. */
const SECTIONS = COLUMNS.flat();

const head = "font-display text-sm font-extrabold [font-stretch:125%]";
const link = "text-muted transition-colors hover:text-ink hover:underline underline-offset-2";

function ScanCta() {
  return (
    <div className="relative mb-12 overflow-hidden rounded-3xl border border-line bg-bg p-5 sm:p-8">
      {/* Soft glow from the signal and accent tokens; decorative only. */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full bg-signal/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-16 size-72 rounded-full bg-accent/15 blur-3xl" />

      <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:gap-8">
        <div className="flex min-w-0 flex-1 items-center gap-4 sm:gap-6">
          <Pip mood="wow" className="size-16 shrink-0 sm:size-20 md:size-24" />
          <div className="min-w-0">
            <p className="font-display text-xl font-extrabold leading-tight sm:text-2xl md:text-3xl">Curious what&apos;s inside your PC?</p>
            <p className="mt-1.5 max-w-xl text-sm text-muted">Ten seconds, no download, nothing uploaded. Pip will read what your browser can see.</p>
          </div>
        </div>
        <Link
          href="/check-my-pc/"
          className="btn-signal inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-bold md:w-auto"
        >
          <ScanSearch className="size-5" aria-hidden="true" />
          Scan this PC
        </Link>
      </div>
    </div>
  );
}

function LinkList({ links, className = "" }: { links: FooterLink[]; className?: string }) {
  return (
    <ul className={className}>
      {links.map((l) => (
        <li key={l.href}>
          <Link className={`${link} block py-1.5 md:inline md:py-0`} href={l.href}>{l.label}</Link>
        </li>
      ))}
    </ul>
  );
}

/** Mobile: one collapsible group per section so the footer is a short list, not a wall of links. */
function MobileNav() {
  return (
    <nav aria-label="Footer" className="divide-y divide-line border-y border-line md:hidden">
      {SECTIONS.map((s) => (
        <details key={s.key} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 [&::-webkit-details-marker]:hidden">
            <span className={head}>{s.title}</span>
            <span className="flex items-center gap-2 text-muted">
              <span className="text-xs tabular-nums">{s.links.length}</span>
              <ChevronDown className="size-4 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
            </span>
          </summary>
          <LinkList links={s.links} className="pb-4 text-sm" />
        </details>
      ))}
    </nav>
  );
}

/** Tablet and up: everything open in an aligned grid. */
function DesktopNav() {
  return (
    <nav aria-label="Footer" className="hidden gap-x-8 gap-y-10 md:grid md:grid-cols-3 xl:grid-cols-5">
      {COLUMNS.map((col, i) => (
        <div key={i} className="space-y-8">
          {col.map((s) => (
            <div key={s.key}>
              <p className={`${head} mb-3`}>{s.title}</p>
              <LinkList links={s.links} className="space-y-2 text-sm" />
            </div>
          ))}
        </div>
      ))}
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-ink bg-surface">
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14">
        <ScanCta />
        <MobileNav />
        <DesktopNav />
      </div>
      <div className="ruler mt-10 md:mt-12" />
      {/* Bottom padding on small screens and right padding on mid widths keep the back-to-top button off the text. */}
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 pb-24 pt-6 text-xs text-muted sm:px-6 md:flex-row md:items-center md:justify-between md:gap-6 md:pb-6 md:pr-20 2xl:pr-6">
        <p className="flex items-start gap-2 leading-relaxed md:items-center">
          <Logo className="size-5 shrink-0" />
          <span>© {new Date().getFullYear()} InspectMyPC. Tests run in your browser; readings stay on your device.</span>
        </p>
        <div className="flex items-center justify-between gap-4 md:justify-end">
          <ThemeToggle />
          <a className="min-w-0 truncate hover:text-ink" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </div>
      <BackToTop />
    </footer>
  );
}
