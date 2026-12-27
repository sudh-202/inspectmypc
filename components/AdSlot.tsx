"use client";

import { useEffect, useRef, useState } from "react";
import { ADSENSE_CLIENT, AD_SLOTS, type AdPlacement } from "@/lib/ads";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * One manual AdSense unit. Renders nothing until a slot ID is set for this placement in lib/ads.ts. The label and
 * the space around the ad exist only after AdSense has marked the unit filled and it has a height, so an unfilled,
 * blocked or not-yet-approved slot shows nothing at all (.ad-wrap in app/globals.css). Keep slots away from tool
 * controls and buttons, and off thin or noindex pages.
 */
export default function AdSlot({ slot, className = "" }: { slot: AdPlacement; className?: string }) {
  const id = AD_SLOTS[slot];
  const pushed = useRef(false);
  const ins = useRef<HTMLModElement>(null);
  const [filled, setFilled] = useState(false);
  useEffect(() => {
    const el = ins.current;
    if (!id || !el) return;
    const check = () => setFilled(el.dataset.adStatus === "filled" && el.offsetHeight > 1);
    const seen = new MutationObserver(check);
    seen.observe(el, { attributes: true, attributeFilter: ["data-ad-status", "style"], childList: true });
    if (!pushed.current) {
      pushed.current = true;
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        /* blocked or not loaded: the slot stays collapsed */
      }
    }
    return () => seen.disconnect();
  }, [id]);
  if (!id) return null;
  return (
    <aside aria-label={filled ? "Advertisement" : undefined} aria-hidden={filled ? undefined : true} data-filled={filled ? "" : undefined} className={`ad-wrap ${className}`}>
      {filled && <p className="mb-1 text-center text-[11px] font-medium uppercase tracking-wide text-muted">Advertisement</p>}
      <ins
        ref={ins}
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={id}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
