"use client";

import { useDevice } from "@/lib/useDevice";
import { osLabel, ramLabel, gpuLabel } from "@/components/tools/DeviceReport";

/** Splits a long label into at most two lines near the middle, so a full GPU name still fits the lid. */
function twoLines(s: string, max = 17): string[] {
  if (s.length <= max) return [s];
  const words = s.split(" ");
  let best = 1, diff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const d = Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length);
    if (d < diff) { diff = d; best = i; }
  }
  return words.length < 2 ? [s] : [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

/** Font size in lid units that keeps `s` inside the 540-unit engraving width (Archivo wide caps are about 0.72em). */
const fit = (s: string, max: number) => Math.min(max, Math.round(540 / (Math.max(1, s.length) * 0.66)));

/**
 * Hero picture: a photo of a processor's blank metal lid, engraved with this visitor's own machine as read in the
 * browser. Only the lid is shown, because the board and chip under it would belong to one brand. The skew matches
 * the lid's perspective in the photo (photo coordinates, 912 x 790), so the lettering scales with the picture.
 */
export default function HeroChip() {
  const d = useDevice();
  const gpu = d ? twoLines(gpuLabel(d).replace(/\((R|TM|C)\)/gi, "").replace(/\s+/g, " ").trim()) : [];
  const head = d ? osLabel(d) : "Your PC";
  const lines: { t: string; size: number; weight: number }[] = d
    ? [
        { t: head, size: fit(head, 84), weight: 800 },
        ...gpu.map((t) => ({ t, size: fit(t, 52), weight: 700 })),
        ...[d.cores ? `${d.cores} CPU threads` : "", `${ramLabel(d.memory, d.ua)}${d.memory ? " memory" : ""}`, `${d.screen.physicalWidth} × ${d.screen.physicalHeight} screen`]
          .filter(Boolean)
          .map((t) => ({ t, size: fit(t, 36), weight: 550 })),
      ]
    : [{ t: head, size: 84, weight: 800 }, { t: "goes here", size: 52, weight: 700 }];
  let y = 0;
  const placed = lines.map((l, i) => {
    y += l.size * (i === 0 ? 0.8 : i > gpu.length ? 1.28 : 1.12) + (i === gpu.length + 1 ? 22 : 0);
    return { ...l, y };
  });

  return (
    <figure>
      <div className="relative mx-auto max-w-[27rem] sm:max-w-[33rem] lg:max-w-[38rem]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/home/lid.webp"
          alt="The blank metal lid of a desktop processor"
          width={912}
          height={790}
          fetchPriority="high"
          className="hero-chip block h-auto w-full"
        />
        <svg viewBox="0 0 912 790" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <g key={d ? "read" : "blank"} transform="matrix(0.972 -0.236 0.262 0.965 150 255)" className={`font-display ${d ? "engrave" : ""}`} style={{ fontStretch: "112%" }}>
            {placed.map((l) => (
              <g key={l.y} fontSize={l.size} fontWeight={l.weight} letterSpacing="-0.01em">
                <text x="1.5" y={l.y + 2.5} fill="#ffffff" fillOpacity="0.95">{l.t}</text>
                <text x="0" y={l.y} fill="#3c3f45">{l.t}</text>
              </g>
            ))}
          </g>
        </svg>
      </div>
      <figcaption className="mx-auto mt-3 max-w-[38rem] text-sm leading-snug text-muted">
        Engraved with what your browser says about this machine. Photo by{" "}
        <a href="https://commons.wikimedia.org/?curid=65898394" className="underline hover:text-ink">Fritzchens Fritz</a>.
      </figcaption>
    </figure>
  );
}
