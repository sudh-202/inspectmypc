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
 * Hero picture: a real photo of a processor with its lid off. The blank metal lid is engraved with this
 * visitor's own machine, read in the browser. The skew matches the lid's perspective in the photo
 * (photo coordinates, 1510 x 890), so the lettering scales with the picture at any width.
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
      <div className="relative -mr-[24%] w-[124%] sm:-mr-[10%] sm:w-[110%] lg:-mr-[16%] lg:w-[116%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/home/chip.webp"
          srcSet="/images/home/chip-900.webp 900w, /images/home/chip.webp 1510w"
          sizes="(min-width: 1024px) 760px, 110vw"
          alt="A desktop processor with its metal lid lifted off, showing the silicon chip underneath"
          width={1510}
          height={890}
          fetchPriority="high"
          className="hero-chip block h-auto w-full"
        />
        <svg viewBox="0 0 1510 890" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <g key={d ? "read" : "blank"} transform="matrix(0.972 -0.236 0.262 0.965 150 345)" className={`font-display ${d ? "engrave" : ""}`} style={{ fontStretch: "112%" }}>
            {placed.map((l) => (
              <g key={l.y} fontSize={l.size} fontWeight={l.weight} letterSpacing="-0.01em">
                <text x="1.5" y={l.y + 2.5} fill="#ffffff" fillOpacity="0.95">{l.t}</text>
                <text x="0" y={l.y} fill="#3c3f45">{l.t}</text>
              </g>
            ))}
          </g>
        </svg>
      </div>
      <figcaption className="mt-3 max-w-md text-sm leading-snug text-muted">
        The engraving is what this browser says about your machine. The chip is a real Ryzen 3 with its lid off, photographed by{" "}
        <a href="https://commons.wikimedia.org/?curid=65898394" className="underline hover:text-ink">Fritzchens Fritz</a>.
      </figcaption>
    </figure>
  );
}
