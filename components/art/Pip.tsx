/*
 * Pip: the InspectMyPC mascot. A little CPU-chip robot with a screen face, an antenna bulb and a
 * magnifier it uses to inspect things. Drawn in a 200x200 box (the magnifier reaches x=205, so the root viewBox is -2 0 212 200); PipFigure is the bare <g> so other
 * scenes can place Pip with a transform.
 */
import { ArtSvg, C, Shadow, Sparkle, SW, Tube, ol } from "./kit";

export type PipMood = "idle" | "happy" | "thinking" | "wow";

const BODY = { x: 50, y: 52, w: 100, h: 96, r: 18 };
const SCREEN = { x: 63, y: 65, w: 74, h: 54, r: 11 };

function Magnifier({ x, y, angle }: { x: number; y: number; angle: number }) {
  // (x, y) is where the hand grips the handle; the lens sits up the handle along `angle`.
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect x={-4} y={-30} width={8} height={26} rx={4} fill={C.accent} {...ol} />
      <circle cx={0} cy={-46} r={17} fill={C.ok} fillOpacity={0.22} />
      <circle cx={0} cy={-46} r={17} stroke={C.ink} strokeWidth={6} />
      <circle cx={0} cy={-46} r={17} stroke={C.signal} strokeWidth={2.2} />
      <path d="M-9 -50 A10 10 0 0 1 -2 -57" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" opacity={0.8} />
    </g>
  );
}

function Hand({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r={7.5} fill={C.signal} {...ol} />;
}

function Face({ mood }: { mood: PipMood }) {
  const eye = C.signal;
  const cheeks = (
    <g fill={C.warn} opacity={0.75}>
      <ellipse cx={74} cy={105} rx={5} ry={3} />
      <ellipse cx={126} cy={105} rx={5} ry={3} />
    </g>
  );
  const mouthStroke = { stroke: eye, strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" } as const;
  switch (mood) {
    case "happy":
      return (
        <g>
          <path d="M80 92 Q87 82 94 92" {...mouthStroke} strokeWidth={4} />
          <path d="M106 92 Q113 82 120 92" {...mouthStroke} strokeWidth={4} />
          <path d="M90 102 Q100 112 110 102 Z" fill={eye} stroke={eye} strokeWidth={2} strokeLinejoin="round" />
          {cheeks}
        </g>
      );
    case "thinking":
      return (
        <g>
          <rect x={81} y={83} width={10} height={14} rx={5} fill={eye} />
          <path d="M106 90 H120" {...mouthStroke} strokeWidth={4} />
          <path d="M79 77 L92 79" {...mouthStroke} strokeWidth={2.5} />
          <path d="M104 80 L119 76" {...mouthStroke} strokeWidth={2.5} />
          <path d="M96 107 Q101 104 106 107 T116 106" {...mouthStroke} />
        </g>
      );
    case "wow":
      return (
        <g>
          <circle cx={86} cy={89} r={9} fill={eye} />
          <circle cx={114} cy={89} r={9} fill={eye} />
          <circle cx={89} cy={86} r={2.6} fill={C.signalInk} />
          <circle cx={117} cy={86} r={2.6} fill={C.signalInk} />
          <ellipse cx={100} cy={108} rx={4.5} ry={5.5} fill="none" stroke={eye} strokeWidth={3} />
          {cheeks}
        </g>
      );
    default:
      return (
        <g>
          <rect x={80} y={82} width={11} height={16} rx={5.5} fill={eye} />
          <rect x={109} y={82} width={11} height={16} rx={5.5} fill={eye} />
          <path d="M93 106 Q100 110 107 106" {...mouthStroke} />
          {cheeks}
        </g>
      );
  }
}

function Arms({ mood }: { mood: PipMood }) {
  // Arms start at the lower body corners. Each mood moves the hands; the right hand holds the magnifier.
  switch (mood) {
    case "happy":
      return (
        <g>
          <Tube d="M54 124 Q36 112 30 88" color={C.signal} />
          <Hand x={29} y={84} />
          <path d="M18 74 Q14 82 18 90 M12 70 Q6 82 12 94" stroke={C.ink} strokeWidth={2} strokeLinecap="round" fill="none" opacity={0.7} />
          <Tube d="M146 124 Q162 128 168 140" color={C.signal} />
          <Magnifier x={170} y={142} angle={18} />
          <Hand x={170} y={142} />
        </g>
      );
    case "thinking":
      return (
        <g>
          <Tube d="M146 124 Q164 132 166 146" color={C.signal} />
          <Magnifier x={167} y={148} angle={10} />
          <Hand x={167} y={148} />
          <Tube d="M54 122 Q30 108 38 70" color={C.signal} />
          <Hand x={40} y={66} />
        </g>
      );
    case "wow":
      return (
        <g>
          <Tube d="M54 120 Q34 106 26 78" color={C.signal} />
          <Hand x={25} y={74} />
          <Tube d="M146 120 Q166 106 172 82" color={C.signal} />
          <Magnifier x={173} y={78} angle={12} />
          <Hand x={173} y={78} />
        </g>
      );
    default:
      return (
        <g>
          <Tube d="M54 124 Q38 132 36 150" color={C.signal} />
          <Hand x={36} y={152} />
          <Tube d="M146 124 Q162 130 166 144" color={C.signal} />
          <Magnifier x={167} y={146} angle={22} />
          <Hand x={167} y={146} />
        </g>
      );
  }
}

/** Pip as a bare group in a 200x200 coordinate box. */
export function PipFigure({ mood = "idle", shadow = true, arms = true }: { mood?: PipMood; shadow?: boolean; arms?: boolean }) {
  const pinsY = [70, 88, 106];
  return (
    <g>
      {shadow ? (
        <Shadow>
          <rect x={BODY.x} y={BODY.y} width={BODY.w} height={BODY.h} rx={BODY.r} />
          <rect x={70} y={146} width={22} height={12} rx={5} />
          <rect x={108} y={146} width={22} height={12} rx={5} />
        </Shadow>
      ) : null}

      {/* Antenna */}
      <path d="M100 52 V30" {...ol} />
      {mood === "wow" ? (
        <g stroke={C.signal} strokeWidth={2.5} strokeLinecap="round">
          <path d="M84 14 L78 9" />
          <path d="M116 14 L122 9" />
          <path d="M100 6 V1" />
        </g>
      ) : null}
      <circle cx={100} cy={22} r={13} fill={C.signal} opacity={0.28} />
      <circle cx={100} cy={22} r={7.5} fill={C.signal} {...ol} />
      <path d="M97 19 A4 4 0 0 1 101 17" stroke={C.ink} strokeWidth={1.6} strokeLinecap="round" />

      {/* Feet */}
      <rect x={70} y={143} width={22} height={12} rx={5} fill={C.surface2} {...ol} />
      <rect x={108} y={143} width={22} height={12} rx={5} fill={C.surface2} {...ol} />

      {/* Side pins */}
      {pinsY.map((y) => (
        <g key={y}>
          <rect x={38} y={y} width={14} height={9} rx={2.5} fill={C.surface2} {...ol} />
          <rect x={148} y={y} width={14} height={9} rx={2.5} fill={C.surface2} {...ol} />
        </g>
      ))}

      {/* Body */}
      <rect x={BODY.x} y={BODY.y} width={BODY.w} height={BODY.h} rx={BODY.r} fill={C.signal} {...ol} />
      <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} rx={SCREEN.r} fill={C.signalInk} {...ol} />
      <Face mood={mood} />

      {/* Chip details below the screen: pin-1 marker and a status LED */}
      <circle cx={63} cy={134} r={3.2} fill={C.signalInk} />
      <path d="M90 133 H110" stroke={C.signalInk} strokeWidth={SW} strokeLinecap="round" opacity={0.55} />
      <circle cx={137} cy={134} r={3.6} fill={C.ok} stroke={C.signalInk} strokeWidth={1.6} />

      {arms ? <Arms mood={mood} /> : null}

      {mood === "thinking" ? (
        <g fill={C.surface} {...ol} strokeWidth={2}>
          <circle cx={150} cy={44} r={4} />
          <circle cx={162} cy={32} r={6} />
          <circle cx={178} cy={16} r={9} />
        </g>
      ) : null}
      {mood === "happy" ? <Sparkle x={172} y={60} r={8} /> : null}
    </g>
  );
}

export default function Pip({
  className,
  mood = "idle",
  title,
}: {
  className?: string;
  mood?: PipMood;
  /** Pass a label when Pip carries meaning; otherwise the art is hidden from assistive tech. */
  title?: string;
}) {
  return (
    <ArtSvg viewBox="-2 0 212 200" className={className} title={title}>
      <PipFigure mood={mood} />
    </ArtSvg>
  );
}
