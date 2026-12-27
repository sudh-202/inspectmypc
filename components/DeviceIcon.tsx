import type { ReactNode } from "react";
import type { IconRef } from "@/lib/deviceIcons";

/** Logo or flag beside a detected value. `data-badge` keeps `.prose-site` from stretching it. */
export function DeviceIcon({ icon, size = "md" }: { icon: IconRef; size?: "md" | "lg" }) {
  const big = size === "lg";
  const img = icon.flag ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img data-badge src={icon.src} alt={icon.alt} width={28} height={21} loading="lazy" className={`shrink-0 rounded-[5px] object-cover ring-1 ring-black/15 ${big ? "h-[30px] w-10" : "h-[21px] w-7"}`} />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img data-badge src={icon.src} alt={icon.alt} width={28} height={28} loading="lazy" className={`shrink-0 rounded-lg bg-white object-contain ring-1 ring-line ${big ? "h-10" : "h-7"} ${icon.wide ? (big ? "w-16 p-1" : "w-11 p-0.5") : big ? "w-10 p-1.5" : "w-7 p-1"}`} />
  );
  if (!icon.badge) return img;
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5">
      {img}
      <span className="rounded-md bg-surface px-1.5 py-0.5 font-display text-xs font-extrabold leading-none text-ink ring-1 ring-line">{icon.badge}</span>
    </span>
  );
}

/** Icons in a row with the value text wrapping beside them (`stack` puts the icons above the text on phones). Falls back to plain text when there are none. */
export function IconValue({ icons, size = "md", stack = false, children }: { icons: (IconRef | null | undefined)[]; size?: "md" | "lg"; stack?: boolean; children: ReactNode }) {
  const list = icons.filter((i): i is IconRef => !!i);
  if (!list.length) return <>{children}</>;
  const suffix = list.map((i) => i.label).filter(Boolean).join(" · ");
  return (
    <span className={`flex min-w-0 gap-2.5 ${stack ? "flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-2.5" : "items-center"}`}>
      <span className="flex shrink-0 flex-wrap items-center gap-1.5">
        {list.map((i) => <DeviceIcon key={i.src + (i.badge ?? "")} icon={i} size={size} />)}
      </span>
      <span className="min-w-0 max-w-full break-words">
        {children}
        {suffix && <span className="whitespace-nowrap font-normal text-muted"> · {suffix}</span>}
      </span>
    </span>
  );
}
