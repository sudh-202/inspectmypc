"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "@/components/Link";
import { TOOLS } from "@/lib/site";
import { countView, detectCountry, loadPopular, regionChoice, saveRegionChoice, useRegionChoice } from "@/lib/region";

/** Never on the screen tests, nor on the tests that count clicks, keys and touches. */
const QUIET = new Set(TOOLS.filter((t) => t.category === "display" || t.category === "input").map((t) => t.path));
const DELAY_MS = 1500;

const shown = (selector: string) => [...document.querySelectorAll(selector)].some((e) => e.getClientRects().length > 0);
/** True while something else needs the bottom of the screen: a full-screen view, Google's consent message or a bottom ad. */
function occupied() {
  return !!document.fullscreenElement
    || shown(".fc-consent-root > *, .fc-message-root > *")
    || [...document.querySelectorAll('ins[data-anchor-status="displayed"]')].some((e) => e.getBoundingClientRect().bottom > innerHeight / 2);
}

/**
 * One small question at the bottom of the page, from the second visit or third page view: may the site put what is
 * popular in the visitor's country first? It lies over the page, so it moves nothing, and it leaves the corner of the
 * back-to-top button free. Either answer is final; without an answer it comes back on the next page.
 */
export default function RegionBar() {
  const pathname = usePathname();
  const choice = useRegionChoice();
  const counted = useRef<string | null>(null);
  const due = useRef(false);
  const doneRef = useRef<HTMLParagraphElement>(null);
  const [offer, setOffer] = useState<{ path: string; code: string; inText: string } | null>(null);
  const [accepted, setAccepted] = useState(false);
  const [free, setFree] = useState(false);

  useEffect(() => {
    if (regionChoice()) return;
    if (counted.current !== pathname) {
      counted.current = pathname;
      due.current = countView();
    }
    if (!due.current || QUIET.has(pathname)) return;
    let live = true;
    const timer = setTimeout(async () => {
      const code = await detectCountry();
      if (!code || !live) return;
      const country = (await loadPopular().catch(() => null))?.countries[code];
      // No list of its own: there is nothing to offer.
      if (live && country?.list === "country" && !regionChoice()) setOffer({ path: pathname, code, inText: country.inText });
    }, DELAY_MS);
    return () => { live = false; clearTimeout(timer); };
  }, [pathname]);

  const open = !!offer && offer.path === pathname && (accepted || !choice);
  useEffect(() => {
    if (!open) return;
    const check = () => setFree(!occupied());
    const first = setTimeout(check);
    const timer = setInterval(check, 500);
    return () => { clearTimeout(first); clearInterval(timer); };
  }, [open]);

  // The pressed button is gone, so the keyboard continues from the answer.
  useEffect(() => { if (accepted) doneRef.current?.focus(); }, [accepted]);

  const button = "rounded-xl border border-line px-3.5 py-2 text-sm font-semibold hover:border-ink";
  return (
    <div role="status">
      {open && free && (
        <section aria-label="Your country" className="pin fixed bottom-5 left-3 right-[5.25rem] z-20 rounded-2xl border border-line bg-surface p-3.5 shadow-bench sm:left-5 sm:right-auto sm:max-w-md">
          {accepted ? (
            <>
              <p ref={doneRef} tabIndex={-1} className="text-sm font-semibold leading-snug outline-none">Done. What&apos;s popular in {offer.inText} now comes first on the home page and in the game list.</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {pathname !== "/can-my-gpu-run/" && <Link href="/can-my-gpu-run/" className={button}>See the games</Link>}
                <button type="button" onClick={() => setOffer(null)} className={button}>Close</button>
              </div>
            </>
          ) : (
            <>
              <p className="text-sm font-semibold leading-snug">Show what&apos;s popular in {offer.inText} first?</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <button type="button" onClick={() => { setAccepted(true); saveRegionChoice({ country: offer.code, on: true }); }} className="btn-signal rounded-xl px-5 py-2 text-sm font-bold">Yes</button>
                <button type="button" onClick={() => saveRegionChoice({ country: offer.code, on: false })} className={button}>No thanks</button>
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
}
