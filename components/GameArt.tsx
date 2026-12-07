"use client";

import { useState } from "react";
import GameCover from "./art/GameCover";
import headers from "@/data/game-headers.json";

/** Newer Steam apps serve their header from a hashed path; those URLs were read from the store API (data/game-headers.json). */
const HEADER_OVERRIDE = headers as Record<string, string>;

/**
 * Store header image for a game, loaded straight from Steam's CDN (not copied to this site), with the
 * generated cover underneath as the fallback if the image is missing or blocked.
 */
export default function GameArt({ appId, slug, title, className = "" }: { appId?: number; slug: string; title: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative aspect-[460/215] w-full overflow-hidden ${className}`}>
      <GameCover seed={slug} title={title} className="absolute inset-0 block h-full w-full" />
      {appId && !failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={HEADER_OVERRIDE[String(appId)] ?? `https://cdn.cloudflare.steamstatic.com/steam/apps/${appId}/header.jpg`}
          alt={`${title} cover art`}
          width={460}
          height={215}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}
