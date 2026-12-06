"use client";

import { useEffect, useState } from "react";
import { median } from "./stats";

/**
 * Measures the display's frame interval once (median of ~90 requestAnimationFrame gaps)
 * and then stops, so it doesn't keep the page rendering while a test runs.
 * Returns milliseconds per frame, or null until measured.
 */
export function useRefreshInterval(): number | null {
  const [ms, setMs] = useState<number | null>(null);
  useEffect(() => {
    let raf = 0;
    let last = 0;
    const deltas: number[] = [];
    const tick = (t: number) => {
      if (last) {
        const d = t - last;
        if (d > 0 && d < 100) deltas.push(d); // skip long gaps from hitches or hidden tabs
      }
      last = t;
      if (deltas.length >= 90) {
        setMs(median(deltas));
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const onVisibility = () => {
      last = 0;
      deltas.length = 0;
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);
  return ms;
}
