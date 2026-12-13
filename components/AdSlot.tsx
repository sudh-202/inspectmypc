"use client";

import { useEffect, useRef } from "react";
import { ADSENSE_CLIENT, AD_SLOTS, type AdPlacement } from "@/lib/ads";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * One manual AdSense unit, labelled "Advertisement". Renders nothing until a slot ID is set for this
 * placement in lib/ads.ts. The wrapper stays collapsed (.ad-wrap in app/globals.css) until AdSense marks
 * the unit filled, so an unfilled or not-yet-approved slot never leaves a blank labelled box. Keep slots away from
 * tool controls and buttons, and off thin or noindex pages.
 */
export default function AdSlot({ slot, className = "" }: { slot: AdPlacement; className?: string }) {
  const id = AD_SLOTS[slot];
  const pushed = useRef(false);
  useEffect(() => {
    if (!id || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* blocked or not loaded: leave the empty slot */
    }
  }, [id]);
  if (!id) return null;
  return (
    <aside aria-label="Advertisement" className={`ad-wrap ${className}`}>
      <p className="mb-1 text-center text-[11px] font-medium uppercase tracking-wide text-muted">Advertisement</p>
      <ins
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
