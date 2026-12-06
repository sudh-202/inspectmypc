"use client";

import { useState } from "react";
import GameCover from "@/components/art/GameCover";

/**
 * Blurred, darkened game art used as the hero backdrop on "Can I run" pages. Loads the Steam store header
 * straight from Steam's CDN, with the generated cover underneath if there is no app id or the image fails.
 * Decorative only: hidden from assistive tech.
 */
export default function HeroBackdrop({ appId, slug, title }: { appId?: number; slug: string; title: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -inset-10 scale-110 opacity-90 blur-2xl saturate-150 [container-type:size] [mask-image:linear-gradient(to_bottom,#000_45%,transparent_85%)]">
        {/* The cover is an SVG that letterboxes, so size it to cover the box (like object-cover) with container units. */}
        <div className="absolute top-1/2 left-1/2 aspect-[460/215] w-[max(100cqw,calc(100cqh*460/215))] -translate-x-1/2 -translate-y-1/2">
          <GameCover seed={slug} title={title} className="block h-full w-full" />
        </div>
        {appId && !failed && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`https://cdn.cloudflare.steamstatic.com/steam/apps/${appId}/header.jpg`}
            alt=""
            width={460}
            height={215}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
      </div>
      <div className="absolute inset-0 bg-bg/60" />
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-bg/40 to-bg to-90%" />
    </div>
  );
}
