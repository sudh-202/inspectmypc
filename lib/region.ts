"use client";

/**
 * Country-aware content, all in one place: which country the visitor is in, what they chose, and what is popular there.
 *
 * - The country comes from Cloudflare's own /cdn-cgi/trace on this site. It is asked for once, and only when the
 *   question in components/region/RegionBar.tsx is due. No location permission, no other service, no Pages Function.
 * - The choice stays in this browser (localStorage). Nothing is sent anywhere.
 * - The HTML in the build is always the worldwide version. Everything here changes the page after it has loaded.
 * - The lists are data/popular-by-country.json, written by scripts/fetch-popular-by-country.mjs.
 */
import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * Home pages in other languages, by language code. Empty until translated pages exist. To add one:
 *
 *   es: "/es/",
 *
 * A visitor whose browser prefers that language then sees a link to it next to the country control
 * (components/region/PopularGames.tsx). It is only a link: nobody is redirected.
 */
export const LANGUAGE_PAGES: Record<string, string> = {};

/** The first page in LANGUAGE_PAGES that fits the browser's languages, unless English comes before it. */
export function languagePage(): { lang: string; href: string; label: string } | null {
  for (const tag of navigator.languages) {
    const lang = tag.split("-")[0].toLowerCase();
    if (lang === "en") return null;
    if (LANGUAGE_PAGES[lang]) return { lang, href: LANGUAGE_PAGES[lang], label: new Intl.DisplayNames(lang, { type: "language" }).of(lang) ?? lang };
  }
  return null;
}

/* ---------- What is popular where ---------- */

export interface CountryList {
  name: string;
  /** The name inside a sentence: "the United States". */
  inText: string;
  /** "worldwide" when Steam has no list for the country, or too few of our games are on it. */
  list: "country" | "worldwide";
  games: string[];
}
export interface PopularData {
  /** First day of the Steam week, YYYY-MM-DD. */
  weekStart: string;
  worldwide: string[];
  games: Record<string, { name: string; steamAppId: number }>;
  countries: Record<string, CountryList | undefined>;
}

let loading: Promise<PopularData> | null = null;
/** The lists are their own small file, loaded only for visitors who need them. */
export function loadPopular(): Promise<PopularData> {
  loading ??= import("@/data/popular-by-country.json").then((m) => m.default as unknown as PopularData);
  loading.catch(() => { loading = null; });
  return loading;
}

const WEEK = 7 * 24 * 3600 * 1000;
/** True until Steam's next week is complete too. After that the pages stop saying "this week". */
export function isThisWeek(data: PopularData) {
  return Date.now() < Date.parse(data.weekStart) + 2 * WEEK;
}

/* ---------- The visitor's choice ---------- */

/** `on: false` means "No thanks" or "Worldwide": the question is never asked again. */
export interface RegionChoice { country: string | null; on: boolean }

const KEY = "imp-region";
const VISITS = "imp-visits";
// If storage is blocked the choice still works until the page is left.
const memory: Record<string, string | null> = {};
function read(key: string) {
  try { return localStorage.getItem(key) ?? memory[key] ?? null; } catch { return memory[key] ?? null; }
}
function write(key: string, value: string | null) {
  memory[key] = value;
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch { /* storage blocked */ }
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(KEY, cb);
  return () => { window.removeEventListener("storage", cb); window.removeEventListener(KEY, cb); };
}

let last: { raw: string | null; value: RegionChoice | null } = { raw: null, value: null };
export function regionChoice(): RegionChoice | null {
  const raw = read(KEY);
  if (raw === last.raw) return last.value;
  let value: RegionChoice | null = null;
  try {
    const d = JSON.parse(raw ?? "null") as { country?: unknown; on?: unknown } | null;
    if (d && typeof d.on === "boolean") value = { country: typeof d.country === "string" ? d.country : null, on: d.on };
  } catch { /* unreadable: treat as no choice */ }
  last = { raw, value };
  return value;
}

export function useRegionChoice() {
  return useSyncExternalStore(subscribe, regionChoice, () => null);
}

export function saveRegionChoice(choice: RegionChoice) {
  write(KEY, JSON.stringify(choice));
  write(VISITS, null); // only needed to decide when to ask
  window.dispatchEvent(new Event(KEY));
}

/** The chosen country's list, once it is loaded. Null for everyone who has not said yes, and on the server. */
export function usePopular(): { code: string; country: CountryList; data: PopularData } | null {
  const choice = useRegionChoice();
  const [data, setData] = useState<PopularData | null>(null);
  const on = !!choice?.on;
  useEffect(() => {
    if (!on) return;
    let live = true;
    loadPopular().then((d) => { if (live) setData(d); }, () => {});
    return () => { live = false; };
  }, [on]);
  const country = on && choice?.country ? data?.countries[choice.country] : undefined;
  return data && country && choice?.country ? { code: choice.country, country, data } : null;
}

/* ---------- When to ask ---------- */

const NEW_VISIT_AFTER = 30 * 60 * 1000;
const ASK_FROM_VISIT = 2;
const ASK_FROM_VIEW = 3;

/** Counts a page view. True from the second visit (30 minutes after the last page) or the third page view. */
export function countView(): boolean {
  let d = { visits: 0, views: 0, last: 0 };
  try { d = { ...d, ...(JSON.parse(read(VISITS) ?? "{}") as Partial<typeof d>) }; } catch { /* unreadable: start again */ }
  const now = Date.now();
  const next = { visits: d.visits + (now - d.last > NEW_VISIT_AFTER ? 1 : 0), views: d.views + 1, last: now };
  write(VISITS, JSON.stringify(next));
  return next.visits >= ASK_FROM_VISIT || next.views >= ASK_FROM_VIEW;
}

const SESSION = "imp-country";
let asking: Promise<string | null> | null = null;

async function traceCountry(): Promise<string | null> {
  try {
    const known = sessionStorage.getItem(SESSION);
    if (known !== null) return known || null;
  } catch { /* storage blocked: ask */ }
  let code = "";
  try {
    const res = await fetch("/cdn-cgi/trace", { cache: "no-store", signal: AbortSignal.timeout(4000) });
    if (res.ok) code = (await res.text()).match(/^loc=([A-Z]{2})$/m)?.[1] ?? "";
  } catch { /* offline, blocked or slow: no country */ }
  if (code === "XX") code = ""; // Cloudflare does not know. Tor ("T1") does not match the pattern above.
  try { sessionStorage.setItem(SESSION, code); } catch { /* storage blocked */ }
  return code || null;
}

/** ISO code of the visitor's country, or null when it is unknown. Asked once per browser session. */
export function detectCountry(): Promise<string | null> {
  if (process.env.NODE_ENV === "development") {
    // Only `next dev`: /?country=KR acts as a visitor from South Korea. The live site ignores it.
    const test = new URLSearchParams(location.search).get("country");
    if (test) return Promise.resolve(test.toUpperCase());
  }
  return (asking ??= traceCountry());
}
