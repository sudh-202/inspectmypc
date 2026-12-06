"use client";

import { useEffect } from "react";

/** Registers the service worker so tools you've opened keep working offline. */
export default function Pwa() {
  useEffect(() => {
    if (!("serviceWorker" in navigator) || location.hostname === "localhost" && location.port === "3000") return;
    const reg = () => navigator.serviceWorker.register("/sw.js").catch(() => {});
    if (document.readyState === "complete") reg();
    else window.addEventListener("load", reg, { once: true });
  }, []);
  return null;
}
