"use client";

import Link from "@/components/Link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import Logo from "./Logo";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";
import Pip from "./art/Pip";
import { TOOLS, CATEGORY_LABELS, type ToolCategory } from "@/lib/site";

const NAV = [
  { href: "/benchmarks/", label: "Benchmarks" },
  { href: "/screen-test/", label: "Screen tests" },
  { href: "/compare/", label: "Compare" },
  { href: "/can-my-gpu-run/", label: "Games" },
  { href: "/blog/", label: "Guides" },
];

type MenuLink = { href: string; name: string; blurb: string; icon: string };
type Group = { id: string; label: string; links: MenuLink[] };

const DATA: MenuLink[] = [
  { href: "/cpu/", name: "CPU database", blurb: "Specs and scores for desktop and laptop processors.", icon: "cpu" },
  { href: "/gpu/", name: "GPU database", blurb: "Graphics cards with memory, power and gaming tier.", icon: "layers" },
  { href: "/compare/", name: "Compare CPUs & GPUs", blurb: "Put two parts side by side, spec by spec.", icon: "scale" },
  { href: "/consoles/", name: "Console specs", blurb: "PlayStation, Xbox and Switch hardware explained.", icon: "gamepad" },
  { href: "/can-my-gpu-run/", name: "Can my GPU run it?", blurb: "Check a game's requirements against your card.", icon: "zap" },
];

const GROUPS: Group[] = [
  ...(Object.keys(CATEGORY_LABELS) as ToolCategory[])
    .map((c) => ({
      id: c,
      label: CATEGORY_LABELS[c],
      links: TOOLS.filter((t) => t.category === c).map((t) => ({ href: t.path, name: t.name, blurb: t.blurb, icon: t.icon })),
    }))
    .filter((g) => g.links.length > 0),
  { id: "data", label: "Hardware data", links: DATA },
];

/** How long the menu waits after the pointer leaves before closing, so a slightly wobbly path doesn't snap it shut. */
const CLOSE_DELAY = 180;

export default function Header() {
  const [menu, setMenu] = useState<"none" | "tools" | "mobile">("none");
  const [group, setGroup] = useState(GROUPS[0].id);
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toolsId = useId();
  const mobileId = useId();

  const cancelClose = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }, []);
  const close = useCallback(() => {
    cancelClose();
    setMenu("none");
  }, [cancelClose]);
  const scheduleClose = useCallback(() => {
    cancelClose();
    timer.current = setTimeout(() => setMenu((m) => (m === "tools" ? "none" : m)), CLOSE_DELAY);
  }, [cancelClose]);

  // Escape and clicks outside the header close whichever menu is open.
  useEffect(() => {
    if (menu === "none") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const wasTools = menu === "tools";
      close();
      if (wasTools) triggerRef.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [menu, close]);

  useEffect(() => cancelClose, [cancelClose]);

  // Any link inside a menu navigates away, so close on click.
  const closeOnLink = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) close();
  };

  const active = GROUPS.find((g) => g.id === group) ?? GROUPS[0];
  const toolsOpen = menu === "tools";
  const mobileOpen = menu === "mobile";

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
      <div
        ref={wrapRef}
        className="relative mx-auto max-w-6xl"
        onPointerEnter={(e) => e.pointerType === "mouse" && cancelClose()}
        onPointerLeave={(e) => e.pointerType === "mouse" && scheduleClose()}
      >
        <div className="flex h-14 items-center gap-2 rounded-full border border-line bg-surface/85 pl-1.5 pr-1.5 shadow-[0_10px_30px_-14px_rgba(0,0,0,0.35)] backdrop-blur-xl supports-[backdrop-filter]:bg-surface/70">
          <Link href="/" className="group flex shrink-0 items-center gap-2 rounded-full pr-2 text-ink" aria-label="InspectMyPC home">
            <span className="grid size-11 place-items-center rounded-full bg-surface-2">
              <Logo className="size-8 transition-transform group-hover:-rotate-6" />
            </span>
            <span className="font-display text-[1.05rem] font-extrabold leading-none tracking-tight [font-stretch:125%]">
              Inspect<span className="text-accent">My</span>PC
            </span>
          </Link>

          <nav aria-label="Main" className="ml-2 hidden items-center gap-0.5 lg:flex">
            <button
              ref={triggerRef}
              type="button"
              aria-expanded={toolsOpen}
              aria-controls={toolsId}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                cancelClose();
                setMenu("tools");
              }}
              onClick={() => setMenu((m) => (m === "tools" ? "none" : "tools"))}
              className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-semibold transition-colors xl:px-3.5 ${
                toolsOpen ? "bg-ink text-bg" : "text-ink/80 hover:bg-surface-2 hover:text-ink"
              }`}
            >
              All tools
              <svg viewBox="0 0 12 12" className={`size-3 transition-transform ${toolsOpen ? "rotate-180" : ""}`} aria-hidden="true">
                <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-medium text-ink/80 transition-colors hover:bg-surface-2 hover:text-ink xl:px-3.5">
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            {/* The toggle sets its own display, so the hiding happens on a wrapper; on phones it is in the menu. */}
            <span className="hidden sm:inline-flex"><ThemeToggle /></span>
            <Link
              href="/check-my-pc/"
              className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-bg transition-opacity hover:opacity-90 sm:inline-flex xl:px-5"
            >
              <span className="size-2 rounded-full bg-signal" aria-hidden="true" />
              Scan this PC
            </Link>
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls={mobileId}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenu((m) => (m === "mobile" ? "none" : "mobile"))}
              className="grid size-11 place-items-center rounded-full bg-surface-2 text-ink lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Desktop mega menu. It stays in the HTML when closed so the links remain crawlable. The pt-2 strip bridges the gap under the pill so hover isn't lost. */}
        <div id={toolsId} hidden={!toolsOpen} className="absolute inset-x-0 top-full pt-2 max-lg:hidden" onClick={closeOnLink}>
          <div className="menu-pop grid grid-cols-[16rem_13rem_minmax(0,1fr)] gap-2 rounded-[1.75rem] border border-line bg-surface p-2 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)]">
            <div className="relative flex flex-col overflow-hidden rounded-[1.35rem] bg-ink p-5 text-bg">
              <div className="pointer-events-none absolute -right-10 -top-10 size-44 rounded-full bg-signal/35 blur-3xl" aria-hidden="true" />
              <Pip mood="happy" className="relative mx-auto h-36 w-auto" />
              <p className="relative mt-3 font-display text-lg font-extrabold leading-tight">Not sure where to start?</p>
              <p className="relative mt-1.5 text-sm leading-relaxed opacity-75">Scan this PC for a plain-English report in about ten seconds. Nothing leaves your browser.</p>
              <Link href="/check-my-pc/" className="btn-signal relative mt-auto inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-bold">
                Open the scanner
              </Link>
            </div>

            <ul className="flex flex-col gap-0.5 rounded-[1.35rem] bg-surface-2 p-2" aria-label="Tool categories">
              {GROUPS.map((g) => {
                const on = g.id === active.id;
                return (
                  <li key={g.id}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setGroup(g.id)}
                      onFocus={() => setGroup(g.id)}
                      onClick={() => setGroup(g.id)}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                        on ? "bg-surface font-semibold text-ink shadow-sm" : "text-muted hover:text-ink"
                      }`}
                    >
                      <span className="leading-snug">{g.label}</span>
                      <span className={`shrink-0 rounded-full px-1.5 text-[11px] tabular-nums ${on ? "bg-signal text-signal-ink" : "bg-surface text-muted"}`}>{g.links.length}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="min-h-[22rem] px-3 py-3">
              {GROUPS.map((g) => (
                <div key={g.id} hidden={g.id !== active.id}>
                  <p className="mb-2 px-2 text-xs font-semibold text-muted">{g.label}</p>
                  <ul className="grid grid-cols-2 gap-x-2 gap-y-0.5">
                    {g.links.map((l) => (
                      <li key={l.href + l.name}>
                        <Link href={l.href} className="group flex items-start gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-surface-2">
                          <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent transition-colors group-hover:bg-signal group-hover:text-signal-ink">
                            <Icon name={l.icon} className="size-4" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-ink">{l.name}</span>
                            <span className="line-clamp-1 block text-xs text-muted">{l.blurb}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile and tablet menu sheet. */}
        <div id={mobileId} hidden={!mobileOpen} className="absolute inset-x-0 top-full pt-2 lg:hidden" onClick={closeOnLink}>
          <div className="menu-pop max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain rounded-[1.75rem] border border-line bg-surface p-3 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)]">
            <Link href="/check-my-pc/" className="flex items-center justify-between gap-3 rounded-2xl bg-ink p-4 text-bg">
              <span>
                <span className="block font-display text-base font-extrabold">Scan this PC</span>
                <span className="block text-xs opacity-75">A plain-English report in about ten seconds.</span>
              </span>
              <Pip mood="happy" className="h-14 w-auto shrink-0" />
            </Link>
            <ul className="mt-3 grid grid-cols-2 gap-1.5">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="block rounded-xl bg-surface-2 px-3 py-2.5 text-sm font-semibold text-ink">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 divide-y divide-line rounded-2xl border border-line">
              {GROUPS.map((g) => (
                <details key={g.id} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {g.label}
                    <span className="flex items-center gap-2 text-xs font-normal text-muted">
                      {g.links.length}
                      <svg viewBox="0 0 12 12" className="size-3 transition-transform group-open:rotate-180" aria-hidden="true">
                        <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                      </svg>
                    </span>
                  </summary>
                  <ul className="px-2 pb-2">
                    {g.links.map((l) => (
                      <li key={l.href + l.name}>
                        <Link href={l.href} className="flex items-center gap-3 rounded-xl px-2 py-2 text-sm text-ink hover:bg-surface-2">
                          <Icon name={l.icon} className="size-4 shrink-0 text-accent" />
                          {l.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between rounded-2xl bg-surface-2 px-4 py-2.5">
              <span className="text-sm text-muted">Theme</span>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
