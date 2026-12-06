/*
 * Hero illustration: the test bench. A monitor on a workbench with a fan, RAM, a graphics card,
 * an SSD under a probe, cables, a pegboard behind, and Pip peeking over the monitor.
 *
 * viewBox: 0 0 640 520.
 * Monitor screen rectangle (for overlaying HTML): x=164 y=126 width=272 height=172, rx=6.
 * As percentages of the artwork: left 25.625%, top 24.231%, width 42.5%, height 33.077%.
 * Pass screen="blank" to get an empty screen (just the surface fill) under an overlay.
 */
import { PipFigure } from "./Pip";
import { ArtSvg, C, Fan, Shadow, Sparkle, Tube, arc, ol } from "./kit";

export const BENCH_VIEWBOX = { width: 640, height: 520 } as const;
export const BENCH_SCREEN = { x: 164, y: 126, width: 272, height: 172 } as const;
/** BENCH_SCREEN as CSS percentages of the artwork box, ready for absolute positioning. */
export const BENCH_SCREEN_PCT = {
  left: "25.625%",
  top: "24.231%",
  width: "42.5%",
  height: "33.077%",
} as const;

const S = BENCH_SCREEN;

function Pegboard() {
  const holes: [number, number][] = [];
  for (let y = 48; y <= 340; y += 28) for (let x = 48; x <= 600; x += 28) holes.push([x, y]);
  return (
    <g>
      <rect x={24} y={24} width={592} height={340} rx={20} fill={C.surface2} />
      <g fill={C.line}>
        {holes.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={3} />
        ))}
      </g>
      {/* screwdriver on two pegs */}
      <g transform="translate(-40 0) rotate(-8 92 120)">
        <rect x={84} y={60} width={16} height={46} rx={7} fill={C.signal} {...ol} />
        <path d="M88 70 V96 M96 70 V96" stroke={C.signalInk} strokeWidth={2} strokeLinecap="round" opacity={0.5} />
        <rect x={89} y={106} width={6} height={58} fill={C.surface} {...ol} />
        <path d="M89 164 L92 174 L95 164Z" fill={C.ink} {...ol} strokeWidth={2} />
      </g>
      {/* coiled cable on a hook */}
      <g transform="translate(-44 0)">
      <path d="M148 52 V70" {...ol} />
      <g fill="none" strokeLinecap="round">
        <ellipse cx={148} cy={102} rx={26} ry={30} stroke={C.ink} strokeWidth={9} />
        <ellipse cx={148} cy={102} rx={26} ry={30} stroke={C.ok} strokeWidth={4.5} />
        <ellipse cx={152} cy={104} rx={19} ry={24} stroke={C.ink} strokeWidth={9} />
        <ellipse cx={152} cy={104} rx={19} ry={24} stroke={C.ok} strokeWidth={4.5} />
        <path d="M168 124 Q176 150 166 168" stroke={C.ink} strokeWidth={9} />
        <path d="M168 124 Q176 150 166 168" stroke={C.ok} strokeWidth={4.5} />
      </g>
      <rect x={160} y={166} width={12} height={14} rx={2} fill={C.surface} {...ol} />
      </g>
      {/* sticky note with a check mark */}
      <g transform="rotate(5 548 104)">
        <Shadow dx={4} dy={4}>
          <rect x={512} y={66} width={74} height={74} rx={4} />
        </Shadow>
        <rect x={512} y={66} width={74} height={74} rx={4} fill={C.signal} {...ol} />
        <path d="M530 104 L544 118 L570 88" stroke={C.signalInk} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={549} cy={70} r={5} fill={C.bad} {...ol} strokeWidth={2} />
      </g>
      {/* little temperature tag */}
      <g transform="rotate(-4 556 210)">
        <rect x={522} y={180} width={68} height={56} rx={8} fill={C.surface} {...ol} />
        <rect x={534} y={192} width={10} height={32} rx={5} fill={C.surface2} {...ol} strokeWidth={2} />
        <rect x={537} y={206} width={4} height={16} rx={2} fill={C.ok} />
        <path d="M554 198 H578 M554 210 H572 M554 222 H576" stroke={C.muted} strokeWidth={2.5} strokeLinecap="round" />
      </g>
    </g>
  );
}

function Screen({ mode }: { mode: "trace" | "blank" }) {
  if (mode === "blank") return <rect x={S.x} y={S.y} width={S.width} height={S.height} rx={6} fill={C.surface} {...ol} />;
  const gx = [196, 228, 260, 292, 324];
  const gy = [150, 182, 214, 246];
  const trace = "M176 236 L196 236 L204 226 L212 240 L222 236 L236 236 L244 200 L252 256 L260 226 L270 236 L292 236 L300 218 L308 244 L316 236 L340 236";
  return (
    <g>
      <rect x={S.x} y={S.y} width={S.width} height={S.height} rx={6} fill={C.surface} {...ol} />
      {/* Contents are drawn for a screen top of 110 and shifted down to the real one. */}
      <g transform={`translate(0 ${S.y - 110})`}>
      <g stroke={C.line} strokeWidth={1.5}>
        {gx.map((x) => (
          <path key={x} d={`M${x} 140 V266`} />
        ))}
        {gy.map((y) => (
          <path key={y} d={`M176 ${y} H344`} />
        ))}
      </g>
      <rect x={176} y={122} width={42} height={8} rx={4} fill={C.signal} />
      <rect x={224} y={122} width={24} height={8} rx={4} fill={C.surface2} />
      <path d={trace} stroke={C.ok} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={340} cy={236} r={4.5} fill={C.ok} {...ol} strokeWidth={2} />
      {/* round gauge */}
      <circle cx={394} cy={176} r={30} fill={C.surface2} {...ol} />
      <path d={arc(394, 176, 22, -120, 120)} stroke={C.line} strokeWidth={6} strokeLinecap="round" />
      <path d={arc(394, 176, 22, -120, 50)} stroke={C.signal} strokeWidth={6} strokeLinecap="round" />
      <path d="M394 176 L408 166" stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
      <circle cx={394} cy={176} r={4} fill={C.ink} />
      <g fill={C.surface2} {...ol} strokeWidth={2}>
        <rect x={366} y={222} width={56} height={10} rx={5} />
        <rect x={366} y={240} width={40} height={10} rx={5} />
      </g>
      <rect x={366} y={222} width={36} height={10} rx={5} fill={C.ok} {...ol} strokeWidth={2} />
      <rect x={366} y={240} width={18} height={10} rx={5} fill={C.signal} {...ol} strokeWidth={2} />
      </g>
    </g>
  );
}

function Monitor({ mode }: { mode: "trace" | "blank" }) {
  return (
    <g>
      <Shadow>
        <rect x={150} y={112} width={300} height={200} rx={14} />
        <rect x={240} y={356} width={120} height={16} rx={6} />
      </Shadow>
      <rect x={285} y={306} width={30} height={54} fill={C.surface2} {...ol} />
      <path d="M292 318 V348" stroke={C.line} strokeWidth={3} strokeLinecap="round" />
      <rect x={240} y={354} width={120} height={18} rx={7} fill={C.surface2} {...ol} />
      <rect x={150} y={112} width={300} height={200} rx={14} fill={C.surface2} {...ol} />
      <Screen mode={mode} />
      <circle cx={300} cy={305} r={3} fill={C.ok} />
    </g>
  );
}

function Bench() {
  return (
    <g>
      <Shadow>
        <rect x={12} y={352} width={616} height={80} rx={8} />
        <rect x={44} y={430} width={26} height={78} />
        <rect x={570} y={430} width={26} height={78} />
      </Shadow>
      <rect x={44} y={420} width={26} height={88} fill={C.surface2} {...ol} />
      <rect x={570} y={420} width={26} height={88} fill={C.surface2} {...ol} />
      <path d="M57 470 L583 470" stroke={C.ink} strokeWidth={2.5} />
      <rect x={12} y={352} width={616} height={52} rx={8} fill={C.surface} {...ol} />
      <rect x={12} y={402} width={616} height={28} rx={6} fill={C.surface2} {...ol} />
      <g stroke={C.ink} strokeWidth={2} strokeLinecap="round" opacity={0.55}>
        {Array.from({ length: 59 }, (_, i) => 30 + i * 10).map((x, i) => (
          <path key={x} d={`M${x} 402 V${i % 5 === 0 ? 416 : 409}`} />
        ))}
      </g>
      <path d="M20 512 H620" stroke={C.line} strokeWidth={2.5} strokeLinecap="round" strokeDasharray="2 10" />
    </g>
  );
}

function CaseFan() {
  return (
    <g>
      <Shadow>
        <rect x={34} y={282} width={96} height={96} rx={12} />
      </Shadow>
      <rect x={34} y={282} width={96} height={96} rx={12} fill={C.surface2} {...ol} />
      {[
        [44, 292],
        [120, 292],
        [44, 368],
        [120, 368],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={3.5} fill={C.surface} {...ol} strokeWidth={1.8} />
      ))}
      <Fan cx={82} cy={330} r={40} />
    </g>
  );
}

function Ram() {
  const stick = (x: number, stripe: string) => (
    <g key={x}>
      <rect x={x} y={262} width={20} height={112} rx={3} fill={C.surface} {...ol} />
      <rect x={x + 5} y={272} width={10} height={56} rx={3} fill={stripe} {...ol} strokeWidth={2} />
      <path d={`M${x + 4} 344 H${x + 16} M${x + 4} 352 H${x + 16}`} stroke={C.muted} strokeWidth={2} strokeLinecap="round" />
      <rect x={x + 3} y={366} width={14} height={8} fill={C.signal} {...ol} strokeWidth={1.8} />
    </g>
  );
  return (
    <g transform="rotate(-7 176 374)">
      <Shadow dx={4} dy={4}>
        <rect x={150} y={262} width={20} height={112} rx={3} />
        <rect x={176} y={262} width={20} height={112} rx={3} />
      </Shadow>
      {stick(150, C.signal)}
      {stick(176, C.ok)}
    </g>
  );
}

function Gpu() {
  return (
    <g>
      <Shadow>
        <rect x={446} y={330} width={160} height={64} rx={10} />
      </Shadow>
      <path d="M589 326 C590 290 520 300 452 290" stroke={C.ink} strokeWidth={4.5} strokeLinecap="round" fill="none" />
      <rect x={446} y={330} width={160} height={64} rx={10} fill={C.surface2} {...ol} />
      <rect x={604} y={322} width={14} height={78} rx={3} fill={C.surface} {...ol} />
      <path d="M446 344 H606" stroke={C.ink} strokeWidth={2.5} />
      <rect x={456} y={334} width={44} height={6} rx={3} fill={C.signal} />
      <rect x={578} y={324} width={22} height={9} rx={2} fill={C.ink} />
      <Fan cx={490} cy={369} r={21} />
      <Fan cx={560} cy={369} r={21} />
    </g>
  );
}

function SsdAndProbe() {
  return (
    <g>
      {/* M.2 SSD lying on the bench */}
      <Shadow dx={3} dy={3}>
        <rect x={322} y={380} width={84} height={16} rx={3} />
      </Shadow>
      <rect x={322} y={380} width={84} height={16} rx={3} fill={C.ok} {...ol} />
      <rect x={334} y={383} width={18} height={10} rx={1.5} fill={C.signalInk} />
      <rect x={358} y={383} width={26} height={10} rx={1.5} fill={C.signalInk} />
      <rect x={390} y={383} width={10} height={10} rx={1.5} fill={C.signal} />
      <circle cx={409} cy={388} r={3} fill={C.surface} {...ol} strokeWidth={1.5} />

      {/* probe lead snaking across the bench and over its left edge */}
      <Tube d="M306 330 C296 310 268 316 266 338 C264 360 240 372 214 378 C188 384 170 394 140 394 C108 394 92 384 62 392 C36 398 22 396 16 418 C12 432 18 446 14 462" color={C.bad} width={4} />
      {/* probe: tip touching the SSD chip */}
      <g transform="rotate(-36 346 382)">
        <path d="M346 382 L346 368" stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
        <rect x={340} y={330} width={12} height={40} rx={5} fill={C.bad} {...ol} />
        <path d="M340 342 H352 M340 350 H352" stroke={C.ink} strokeWidth={2} />
        <rect x={342} y={316} width={8} height={16} rx={3} fill={C.surface2} {...ol} strokeWidth={2} />
      </g>
      <Sparkle x={378} y={350} r={7} />

      {/* spare screws */}
      {[
        [420, 400],
        [434, 396],
      ].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r={4.5} fill={C.surface2} {...ol} strokeWidth={2} />
          <path d={`M${x - 2} ${y} H${x + 2}`} stroke={C.ink} strokeWidth={1.6} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}

export default function BenchScene({
  className,
  screen = "trace",
  title,
}: {
  className?: string;
  /** "blank" leaves the screen empty for an HTML overlay positioned with BENCH_SCREEN_PCT. */
  screen?: "trace" | "blank";
  title?: string;
}) {
  return (
    <ArtSvg viewBox="0 0 640 520" className={className} title={title}>
      <Pegboard />
      <Bench />
      {/* Pip sits behind the monitor; only the head shows above the bezel. */}
      <g transform="translate(296 -2) scale(0.95)">
        <PipFigure mood="happy" arms={false} />
      </g>
      <Monitor mode={screen} />
      {/* Pip's hands gripping the top of the bezel */}
      <circle cx={352} cy={113} r={8} fill={C.signal} {...ol} />
      <circle cx={438} cy={113} r={8} fill={C.signal} {...ol} />
      <CaseFan />
      <Ram />
      <Gpu />
      <SsdAndProbe />
    </ArtSvg>
  );
}
