"use client";

import { useState } from "react";
import missing from "@/data/games-without-hero.json";
import GameArt from "@/components/GameArt";

const CDN = "https://cdn.cloudflare.steamstatic.com/steam/apps";

/** The game's wide library art from Steam (3.1:1), behind the banner. Games without one get their store capsule, blurred. */
export default function GameBackdrop({ appId, slug }: { appId?: number; slug: string }) {
  const [failed, setFailed] = useState(false);
  const wide = !!appId && !(missing as number[]).includes(appId) && !failed;
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {wide ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`${CDN}/${appId}/library_hero.jpg`} alt="" width={1920} height={620} fetchPriority="high" decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} className="h-full w-full object-cover object-[50%_20%]" />
      ) : (
        <div className="absolute inset-[-8%] blur-xl [&>div]:h-full [&_span]:hidden"><GameArt appId={appId} slug={slug} title="" large className="!aspect-auto" /></div>
      )}
      <span className="shade shade-game" />
    </div>
  );
}
