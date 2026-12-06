/*
 * Shared drawing kit for the illustration set ("field bench" art).
 * Every colour is a theme token so the art follows light and dark mode with no extra CSS.
 * Visual rules: 2.5px ink outlines, round joins, flat fills, one hard offset shadow per object.
 */
import type { ReactNode, SVGProps } from "react";

export const C = {
  bg: "var(--bg)",
  surface: "var(--surface)",
  surface2: "var(--surface-2)",
  ink: "var(--ink)",
  muted: "var(--muted)",
  line: "var(--line)",
  accent: "var(--accent)",
  signal: "var(--signal)",
  signalInk: "var(--signal-ink)",
  ok: "var(--ok)",
  warn: "var(--warn)",
  bad: "var(--bad)",
} as const;

/** Hard offset shadow colour and distance shared by every object. */
export const SHADOW = C.line;
export const SHADOW_DX = 5;
export const SHADOW_DY = 5;

export const SW = 2.5;

/** Outline props: ink stroke at the standard weight. */
export const ol = {
  stroke: C.ink,
  strokeWidth: SW,
  strokeLinejoin: "round",
  strokeLinecap: "round",
} as const satisfies SVGProps<SVGElement>;

/** Wraps silhouette shapes and paints them as the hard offset shadow. */
export function Shadow({ children, dx = SHADOW_DX, dy = SHADOW_DY }: { children: ReactNode; dx?: number; dy?: number }) {
  return (
    <g transform={`translate(${dx} ${dy})`} fill={SHADOW} stroke={SHADOW} strokeWidth={SW} strokeLinejoin="round">
      {children}
    </g>
  );
}

/** Four-point sparkle, used sparingly as a "something good happened" accent. */
export function Sparkle({ x, y, r = 7, fill = C.signal }: { x: number; y: number; r?: number; fill?: string }) {
  const k = r * 0.28;
  return (
    <path
      d={`M${x} ${y - r} Q${x + k} ${y - k} ${x + r} ${y} Q${x + k} ${y + k} ${x} ${y + r} Q${x - k} ${y + k} ${x - r} ${y} Q${x - k} ${y - k} ${x} ${y - r}Z`}
      fill={fill}
      {...ol}
      strokeWidth={2}
    />
  );
}

/** Thick outlined tube (arms, cables): an ink stroke with a narrower colour stroke on top. */
export function Tube({ d, color, width = 7 }: { d: string; color: string; width?: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={C.ink} strokeWidth={width + SW * 2} />
      <path d={d} stroke={color} strokeWidth={width} />
    </g>
  );
}

/** Root <svg> wrapper: decorative by default, labelled when a title is passed. */
export function ArtSvg({
  viewBox,
  className,
  title,
  children,
}: {
  viewBox: string;
  className?: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}
