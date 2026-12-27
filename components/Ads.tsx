"use client";

/**
 * Which pages load the AdSense script. Client components because the decision has to hold for in-site navigation too:
 * once the script is on a page the browser keeps it until the next full load, and Auto ads could then show on a page
 * that must stay free of ads.
 *
 *  - <SiteAds /> in app/layout.tsx loads it on every page except the template pages (TEMPLATE_PAGE in lib/ads.ts).
 *  - <PageAds allowed={...} /> on each template page loads it only when the page may carry ads (lib/indexTier.ts).
 *
 * Ad-free pages are reached with a full page load whenever the script is already there: links are left to the browser,
 * and anything else that gets there (the back button) reloads the page before it is painted.
 */
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";
import { ADSENSE_CLIENT, TEMPLATE_PAGE } from "@/lib/ads";

/** True once this document has the script. A full load starts again at false, so the reload below cannot loop. */
let loaded = false;

/** True when an in-site navigation to this address would take the ad script along to a page that may have to be free of it. */
export function needsFullLoad(pathname: string) {
  return loaded && TEMPLATE_PAGE.test(pathname);
}

function onClick(e: MouseEvent) {
  if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
  if (!a || a.origin !== location.origin || a.pathname === location.pathname || !needsFullLoad(a.pathname)) return;
  // The router never sees the click, so the browser follows the link itself.
  e.stopPropagation();
}

function AdScript() {
  useEffect(() => {
    loaded = true;
    window.addEventListener("click", onClick, true); // the same function is only ever added once
  }, []);
  // Plain script on purpose: next/script adds a data-nscript attribute that AdSense warns about. React puts it in the
  // head, in the static HTML as well, and never adds it twice.
  return <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`} crossOrigin="anonymous" />;
}

function AdFree() {
  useLayoutEffect(() => {
    if (!loaded) return;
    document.documentElement.style.visibility = "hidden";
    location.reload();
  }, []);
  return null;
}

export function SiteAds() {
  return TEMPLATE_PAGE.test(usePathname()) ? null : <AdScript />;
}

export function PageAds({ allowed }: { allowed: boolean }) {
  return allowed ? <AdScript /> : <AdFree />;
}
