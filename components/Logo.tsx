/*
 * InspectMyPC mark: a marigold chip with a trace pulse across its face (the same chip Pip is
 * built from). Pins use --ink so they read on either theme; the chip outline and trace use
 * --signal-ink, which stays dark on marigold in both themes. public/favicon.svg and
 * public/icons/* (scripts/icons.mjs) draw the same mark on a graphite tile.
 */
export default function Logo({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" fill="none">
      <g stroke="var(--ink)" strokeWidth={7} strokeLinecap="round">
        <path d="M40 8 V20 M60 8 V20 M80 8 V20" />
        <path d="M40 100 V112 M60 100 V112 M80 100 V112" />
        <path d="M8 40 H20 M8 60 H20 M8 80 H20" />
        <path d="M100 40 H112 M100 60 H112 M100 80 H112" />
      </g>
      <rect x={21} y={21} width={78} height={78} rx={16} fill="var(--signal)" stroke="var(--signal-ink)" strokeWidth={6} />
      <path
        d="M34 64 H48 L55 44 L66 82 L73 60 H86"
        stroke="var(--signal-ink)"
        strokeWidth={7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={34} cy={34} r={4.5} fill="var(--signal-ink)" />
    </svg>
  );
}
