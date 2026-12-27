"use client";

import { useState } from "react";
import headers from "@/data/game-headers.json";
import noCapsule from "@/data/games-without-capsule.json";

/** Newer Steam apps serve their header from a hashed path; those URLs were read from the store API (data/game-headers.json). */
const HEADER_OVERRIDE = headers as Record<string, string>;
const CDN = "https://cdn.cloudflare.steamstatic.com/steam/apps";

/**
 * Official store art for a game, loaded straight from Steam's CDN (not copied to this site). `large` asks for the
 * 616 px capsule where Steam has one. If the picture is missing or blocked, the game's name is shown instead.
 */
export default function GameArt({ appId, slug, title, className = "", large = false }: { appId?: number; slug: string; title: string; className?: string; large?: boolean }) {
  const [failed, setFailed] = useState(0);
  const header = HEADER_OVERRIDE[String(appId)] ?? `${CDN}/${appId}/header.jpg`;
  const sources = !appId ? [] : large && !(noCapsule as number[]).includes(appId) ? [`${CDN}/${appId}/capsule_616x353.jpg`, header] : [header];
  const src = sources[failed];
  return (
    <div data-game={slug} className={`relative w-full overflow-hidden bg-[#19191d] ${large && sources.length > 1 ? "aspect-[616/353]" : "aspect-[460/215]"} ${className}`}>
      <span aria-hidden="true" className="absolute inset-0 grid place-items-center p-4 text-center font-display text-lg font-bold leading-tight text-white">{title}</span>
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt={`${title} cover art`}
          width={large ? 616 : 460}
          height={large ? 353 : 215}
          loading={large ? "eager" : "lazy"}
          fetchPriority={large ? "high" : "auto"}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(failed + 1)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}
