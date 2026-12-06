/*
 * Spot illustrations for tool cards and section headers. Each variant fills a 320x200 box and
 * follows the Pip language: ink outlines, flat token fills, one hard offset shadow per object.
 */
import type { ReactNode } from "react";
import { ArtSvg, C, Fan, Shadow, Sparkle, Tube, arc, ol, pt } from "./kit";

export type SpotName =
  | "dial"
  | "pixels"
  | "versus"
  | "console"
  | "chip"
  | "gpu"
  | "calculator"
  | "keys"
  | "audio"
  | "wifi";

const LABELS: Record<SpotName, string> = {
  dial: "Benchmark gauge",
  pixels: "Screen with stuck pixels",
  versus: "Two chips facing off",
  console: "Game controller and console",
  chip: "Processor and database",
  gpu: "Graphics card",
  calculator: "Frame-time bars and calculator",
  keys: "Keyboard and mouse",
  audio: "Speaker with sound waves",
  wifi: "Router with wireless signal",
};

/** Small plus-shaped bench marks that fill empty corners. */
function Marks({ at }: { at: [number, number][] }) {
  return (
    <g stroke={C.muted} strokeWidth={2} strokeLinecap="round" opacity={0.6}>
      {at.map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x - 4} ${y} H${x + 4} M${x} ${y - 4} V${y + 4}`} />
      ))}
    </g>
  );
}

function Dial() {
  const cx = 160, cy = 112, r = 78;
  const segs: [number, number, string][] = [
    [-125, -10, C.ok],
    [-6, 55, C.signal],
    [59, 95, C.warn],
    [99, 125, C.bad],
  ];
  const needle = 68;
  const [nx, ny] = pt(cx, cy, r - 22, needle);
  return (
    <g>
      <Shadow>
        <circle cx={cx} cy={cy} r={r + 8} />
        <rect x={149} y={14} width={22} height={18} rx={4} />
      </Shadow>
      <rect x={155} y={24} width={10} height={10} fill={C.surface2} {...ol} />
      <rect x={147} y={12} width={26} height={14} rx={5} fill={C.signal} {...ol} />
      <path d="M96 52 L86 42" {...ol} strokeWidth={6} stroke={C.ink} />
      <path d="M96 52 L86 42" strokeWidth={2} stroke={C.surface2} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={r + 8} fill={C.surface} {...ol} />
      <circle cx={cx} cy={cy} r={r - 2} fill="none" stroke={C.line} strokeWidth={2} />
      {segs.map(([a1, a2, col]) => (
        <path key={a1} d={arc(cx, cy, r - 10, a1, a2)} stroke={col} strokeWidth={12} strokeLinecap="round" />
      ))}
      {Array.from({ length: 11 }, (_, i) => -125 + i * 25).map((a) => {
        const [x1, y1] = pt(cx, cy, r - 24, a);
        const [x2, y2] = pt(cx, cy, r - 32, a);
        return <path key={a} d={`M${x1} ${y1} L${x2} ${y2}`} stroke={C.ink} strokeWidth={2.5} strokeLinecap="round" />;
      })}
      <rect x={136} y={140} width={48} height={20} rx={6} fill={C.signalInk} {...ol} />
      <g fill={C.signal}>
        <rect x={143} y={146} width={8} height={8} rx={1.5} />
        <rect x={156} y={146} width={8} height={8} rx={1.5} />
        <rect x={169} y={146} width={8} height={8} rx={1.5} opacity={0.4} />
      </g>
      <path d={`M${cx} ${cy} L${nx} ${ny}`} stroke={C.ink} strokeWidth={9} strokeLinecap="round" />
      <path d={`M${cx} ${cy} L${nx} ${ny}`} stroke={C.bad} strokeWidth={4} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={10} fill={C.signal} {...ol} />
      <g stroke={C.ink} strokeWidth={2.5} strokeLinecap="round" opacity={0.7}>
        <path d="M262 70 H288" />
        <path d="M256 86 H296" />
        <path d="M266 102 H284" />
      </g>
      <Sparkle x={52} y={150} r={8} />
      <Marks at={[[40, 50], [282, 160]]} />
    </g>
  );
}

function Pixels() {
  const sx = 64, sy = 34, cw = 17, cols = 9, rows = 6;
  const stuck: Record<string, string> = { "2-1": C.bad, "6-3": C.ok, "4-4": C.signal, "7-0": C.signalInk };
  return (
    <g>
      <Shadow>
        <rect x={50} y={20} width={180} height={124} rx={12} />
        <rect x={110} y={164} width={60} height={12} rx={6} />
      </Shadow>
      <rect x={130} y={140} width={20} height={28} fill={C.surface2} {...ol} />
      <rect x={106} y={164} width={68} height={12} rx={6} fill={C.surface2} {...ol} />
      <rect x={50} y={20} width={180} height={124} rx={12} fill={C.surface2} {...ol} />
      <rect x={sx - 4} y={sy - 4} width={cols * cw + 4} height={rows * cw + 4} rx={5} fill={C.surface} {...ol} />
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const col = stuck[`${c}-${r}`];
          return (
            <rect
              key={`${c}-${r}`}
              x={sx + c * cw}
              y={sy + r * cw}
              width={cw - 4}
              height={cw - 4}
              rx={2}
              fill={col ?? C.surface2}
              stroke={col ? C.ink : "none"}
              strokeWidth={col ? 2 : 0}
            />
          );
        }),
      )}
      {/* magnifier over the jade stuck pixel */}
      <Tube d="M262 138 L292 172" color={C.accent} width={9} />
      <circle cx={244} cy={116} r={36} fill={C.surface} {...ol} />
      <g>
        <rect x={222} y={96} width={12} height={40} rx={3} fill={C.bad} {...ol} strokeWidth={2} />
        <rect x={238} y={96} width={12} height={40} rx={3} fill={C.ok} {...ol} strokeWidth={2} />
        <rect x={254} y={96} width={12} height={40} rx={3} fill={C.signal} {...ol} strokeWidth={2} />
      </g>
      <circle cx={244} cy={116} r={36} stroke={C.ink} strokeWidth={8} />
      <circle cx={244} cy={116} r={36} stroke={C.signal} strokeWidth={3} />
      <path d="M220 104 A26 26 0 0 1 232 90" stroke={C.ink} strokeWidth={2.5} strokeLinecap="round" opacity={0.6} />
      <Sparkle x={34} y={156} r={8} />
      <Marks at={[[284, 36], [30, 40]]} />
    </g>
  );
}

function MiniChip({ x, y, body, face }: { x: number; y: number; body: string; face: ReactNode }) {
  const pins = [16, 34, 52];
  return (
    <g transform={`translate(${x} ${y})`}>
      <Shadow>
        <rect x={0} y={0} width={88} height={80} rx={14} />
      </Shadow>
      {pins.map((p) => (
        <g key={p}>
          <rect x={-11} y={p} width={13} height={8} rx={2.5} fill={C.surface2} {...ol} />
          <rect x={86} y={p} width={13} height={8} rx={2.5} fill={C.surface2} {...ol} />
          <rect x={p + 4} y={-11} width={8} height={13} rx={2.5} fill={C.surface2} {...ol} />
          <rect x={p + 4} y={78} width={8} height={13} rx={2.5} fill={C.surface2} {...ol} />
        </g>
      ))}
      <rect x={0} y={0} width={88} height={80} rx={14} fill={body} {...ol} />
      <rect x={12} y={12} width={64} height={44} rx={9} fill={C.signalInk} {...ol} />
      {face}
      <circle cx={13} cy={68} r={3} fill={C.signalInk} />
    </g>
  );
}

function Versus() {
  const eye = C.signal;
  // Both chips glare toward the middle: pupils sit on the inner side of each eye.
  const face = (look: 1 | -1) => (
    <g>
      <path d="M24 24 L38 29" stroke={eye} strokeWidth={3} strokeLinecap="round" />
      <path d="M64 24 L50 29" stroke={eye} strokeWidth={3} strokeLinecap="round" />
      <rect x={29 + look * 3} y={31} width={9} height={11} rx={4} fill={eye} />
      <rect x={50 + look * 3} y={31} width={9} height={11} rx={4} fill={eye} />
      <path d={look > 0 ? "M38 49 Q46 46 54 50" : "M34 50 Q42 46 50 49"} stroke={eye} strokeWidth={3} strokeLinecap="round" fill="none" />
    </g>
  );
  return (
    <g>
      <MiniChip x={26} y={58} body={C.signal} face={face(1)} />
      <MiniChip x={206} y={58} body={C.ok} face={face(-1)} />
      <Shadow>
        <path d="M168 40 L142 104 H160 L150 160 L182 88 H164 L176 40Z" />
      </Shadow>
      <path d="M168 40 L142 104 H160 L150 160 L182 88 H164 L176 40Z" fill={C.signal} {...ol} />
      <g stroke={C.ink} strokeWidth={2.5} strokeLinecap="round">
        <path d="M146 34 L140 26" />
        <path d="M134 44 L126 40" />
        <path d="M178 166 L184 174" />
        <path d="M190 156 L198 160" />
      </g>
      <Sparkle x={160} y={20} r={7} />
      <Marks at={[[30, 170], [292, 30]]} />
    </g>
  );
}

function Console() {
  const pad = "M70 108 C70 94 82 88 96 88 H164 C178 88 190 94 190 108 L199 148 C202 165 186 174 175 163 L161 147 H99 L85 163 C74 174 58 165 61 148 Z";
  return (
    <g>
      <Shadow>
        <rect x={130} y={36} width={160} height={76} rx={12} />
      </Shadow>
      <rect x={130} y={36} width={160} height={76} rx={12} fill={C.surface2} {...ol} />
      <path d="M144 52 H236" stroke={C.ink} strokeWidth={2.5} strokeLinecap="round" />
      <g stroke={C.muted} strokeWidth={2} strokeLinecap="round">
        <path d="M250 50 V74" />
        <path d="M260 50 V74" />
        <path d="M270 50 V74" />
      </g>
      <rect x={144} y={92} width={60} height={8} rx={4} fill={C.surface} {...ol} strokeWidth={2} />
      <circle cx={272} cy={96} r={5} fill={C.ok} {...ol} strokeWidth={2} />
      <path d="M130 140 C116 150 110 176 140 178 C176 180 214 176 228 150 C238 132 246 122 252 112" fill="none" stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
      <Shadow>
        <path d={pad} />
      </Shadow>
      <path d={pad} fill={C.surface} {...ol} />
      <path d="M94 104 V128 M82 116 H106" stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
      <circle cx={160} cy={104} r={6} fill={C.signal} {...ol} strokeWidth={2} />
      <circle cx={172} cy={116} r={6} fill={C.bad} {...ol} strokeWidth={2} />
      <circle cx={160} cy={128} r={6} fill={C.ok} {...ol} strokeWidth={2} />
      <circle cx={148} cy={116} r={6} fill={C.warn} {...ol} strokeWidth={2} />
      <circle cx={114} cy={140} r={9} fill={C.surface2} {...ol} />
      <circle cx={146} cy={140} r={9} fill={C.surface2} {...ol} />
      <path d="M120 106 H136" stroke={C.muted} strokeWidth={3} strokeLinecap="round" />
      <Sparkle x={58} y={58} r={8} />
      <Marks at={[[300, 150], [40, 170]]} />
    </g>
  );
}

function Chip() {
  const pins = [0, 1, 2, 3, 4, 5];
  return (
    <g>
      <path d="M182 100 H212 Q222 100 222 90 V78" stroke={C.ok} strokeWidth={3} strokeDasharray="1 7" strokeLinecap="round" />
      <path d="M182 120 H232 Q242 120 242 130 V134" stroke={C.ok} strokeWidth={3} strokeDasharray="1 7" strokeLinecap="round" />
      <Shadow>
        <rect x={52} y={42} width={124} height={124} rx={12} />
      </Shadow>
      {pins.map((i) => {
        const p = 60 + i * 18;
        return (
          <g key={i} fill={C.signal} {...ol} strokeWidth={2}>
            <rect x={p} y={32} width={8} height={14} rx={2} />
            <rect x={p} y={162} width={8} height={14} rx={2} />
            <rect x={42} y={p} width={14} height={8} rx={2} />
            <rect x={172} y={p} width={14} height={8} rx={2} />
          </g>
        );
      })}
      <rect x={52} y={42} width={124} height={124} rx={12} fill={C.ok} {...ol} />
      <rect x={72} y={62} width={84} height={84} rx={8} fill={C.surface} {...ol} />
      <path d="M80 70 L92 70 L80 82Z" fill={C.ink} />
      <rect x={94} y={84} width={40} height={40} rx={6} fill={C.signal} {...ol} />
      <path d="M102 98 H126 M102 110 H118" stroke={C.signalInk} strokeWidth={3} strokeLinecap="round" />
      {/* database stack */}
      <Shadow>
        <path d="M206 54 V146 A40 12 0 0 0 286 146 V54Z" />
      </Shadow>
      {[118, 86, 54].map((y, i) => (
        <g key={y}>
          <path d={`M206 ${y} V${y + 28} A40 12 0 0 0 286 ${y + 28} V${y}`} fill={C.surface2} {...ol} />
          <ellipse cx={246} cy={y} rx={40} ry={12} fill={i === 2 ? C.surface : C.surface2} {...ol} />
          <circle cx={272} cy={y + 22} r={3.5} fill={i === 0 ? C.signal : C.ok} />
          <path d={`M216 ${y + 22} H246`} stroke={C.muted} strokeWidth={2.5} strokeLinecap="round" />
        </g>
      ))}
      <Sparkle x={292} y={30} r={8} />
      <Marks at={[[26, 30], [200, 182]]} />
    </g>
  );
}

function Gpu() {
  return (
    <g>
      <Shadow>
        <rect x={44} y={52} width={240} height={96} rx={12} />
        <rect x={22} y={44} width={20} height={130} rx={4} />
      </Shadow>
      {/* bracket */}
      <rect x={22} y={44} width={20} height={130} rx={4} fill={C.surface} {...ol} />
      <g stroke={C.muted} strokeWidth={2.5} strokeLinecap="round">
        <path d="M32 64 V84" />
        <path d="M32 96 V116" />
      </g>
      <rect x={28} y={128} width={8} height={16} rx={2} fill={C.ink} />
      {/* gold fingers */}
      <rect x={94} y={146} width={110} height={14} rx={2} fill={C.signal} {...ol} strokeWidth={2} />
      <g stroke={C.signalInk} strokeWidth={1.5} opacity={0.6}>
        {Array.from({ length: 12 }, (_, i) => 102 + i * 8.4).map((x) => (
          <path key={x} d={`M${x} 150 V157`} />
        ))}
      </g>
      {/* body */}
      <rect x={44} y={52} width={240} height={96} rx={12} fill={C.surface2} {...ol} />
      <path d="M44 72 H284" stroke={C.ink} strokeWidth={2.5} />
      <rect x={58} y={58} width={70} height={8} rx={4} fill={C.signal} />
      <rect x={240} y={38} width={30} height={16} rx={3} fill={C.ink} />
      <g fill={C.surface2}>
        <rect x={245} y={42} width={5} height={8} rx={1} />
        <rect x={253} y={42} width={5} height={8} rx={1} />
        <rect x={261} y={42} width={5} height={8} rx={1} />
      </g>
      <Fan cx={112} cy={110} r={31} />
      <Fan cx={216} cy={110} r={31} />
      <circle cx={164} cy={88} r={4} fill={C.ok} {...ol} strokeWidth={1.8} />
      <Sparkle x={300} y={164} r={8} />
      <Sparkle x={292} y={22} r={5} fill={C.ok} />
    </g>
  );
}

function Calculator() {
  const bars = [44, 48, 42, 50, 46, 92, 47, 44, 64, 46, 43];
  return (
    <g>
      <Shadow>
        <rect x={20} y={30} width={196} height={140} rx={12} />
        <rect x={232} y={44} width={70} height={124} rx={12} />
      </Shadow>
      <rect x={20} y={30} width={196} height={140} rx={12} fill={C.surface} {...ol} />
      <path d="M36 154 H202" stroke={C.ink} strokeWidth={2.5} strokeLinecap="round" />
      {bars.map((h, i) => {
        const col = h > 80 ? C.bad : h > 60 ? C.warn : C.ok;
        return <rect key={i} x={38 + i * 15} y={150 - h} width={10} height={h} rx={3} fill={col} {...ol} strokeWidth={2} />;
      })}
      <path d="M32 92 H206" stroke={C.signal} strokeWidth={3} strokeDasharray="7 6" strokeLinecap="round" />
      <circle cx={113} cy={50} r={6} fill={C.signal} {...ol} strokeWidth={2} />
      {/* calculator */}
      <rect x={232} y={44} width={70} height={124} rx={12} fill={C.surface2} {...ol} />
      <rect x={242} y={54} width={50} height={26} rx={5} fill={C.signalInk} {...ol} />
      <g fill={C.signal}>
        <rect x={262} y={61} width={6} height={12} rx={1.5} />
        <rect x={271} y={61} width={6} height={12} rx={1.5} />
        <rect x={280} y={61} width={6} height={12} rx={1.5} />
      </g>
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}${c}`}
            x={243 + c * 17}
            y={90 + r * 22}
            width={13}
            height={15}
            rx={3}
            fill={r === 2 && c === 2 ? C.signal : C.surface}
            {...ol}
            strokeWidth={2}
          />
        )),
      )}
      <Sparkle x={300} y={24} r={8} />
      <Marks at={[[228, 184], [14, 186]]} />
    </g>
  );
}

function Keys() {
  const rows = [
    { y: 82, n: 10, x0: 36 },
    { y: 104, n: 9, x0: 44 },
    { y: 126, n: 8, x0: 52 },
  ];
  return (
    <g>
      <path d="M262 92 C262 60 236 50 214 58" stroke={C.ink} strokeWidth={3} strokeLinecap="round" fill="none" />
      <Shadow>
        <rect x={24} y={68} width={214} height={106} rx={12} />
        <path d="M244 118 C244 98 254 90 266 90 C278 90 288 98 288 118 V144 C288 162 278 170 266 170 C254 170 244 162 244 144Z" />
      </Shadow>
      <rect x={24} y={68} width={214} height={106} rx={12} fill={C.surface2} {...ol} />
      {rows.map((row) =>
        Array.from({ length: row.n }, (_, i) => {
          const hot = row.y === 104 && i === 3;
          const x = row.x0 + i * 19.6;
          return (
            <g key={`${row.y}-${i}`}>
              <rect x={x} y={row.y + (hot ? 2 : 0)} width={15} height={16} rx={3.5} fill={hot ? C.signal : C.surface} {...ol} strokeWidth={2} />
              {!hot ? <path d={`M${x + 3} ${row.y + 17} H${x + 12}`} stroke={C.line} strokeWidth={2} strokeLinecap="round" /> : null}
            </g>
          );
        }),
      )}
      <rect x={82} y={148} width={98} height={16} rx={4} fill={C.surface} {...ol} strokeWidth={2} />
      <rect x={40} y={148} width={34} height={16} rx={4} fill={C.surface} {...ol} strokeWidth={2} />
      <rect x={188} y={148} width={34} height={16} rx={4} fill={C.surface} {...ol} strokeWidth={2} />
      {/* mouse */}
      <path d="M244 118 C244 98 254 90 266 90 C278 90 288 98 288 118 V144 C288 162 278 170 266 170 C254 170 244 162 244 144Z" fill={C.surface} {...ol} />
      <path d="M244 120 H288 M266 90 V120" stroke={C.ink} strokeWidth={2.5} />
      <path d="M266 90 C254 90 244 98 244 118 V120 H266Z" fill={C.signal} {...ol} />
      <rect x={262} y={100} width={8} height={13} rx={4} fill={C.ink} />
      <g stroke={C.ink} strokeWidth={2.5} strokeLinecap="round">
        <path d="M100 64 L94 54" />
        <path d="M110 60 V48" />
        <path d="M120 64 L126 54" />
      </g>
      <Sparkle x={44} y={40} r={8} />
      <Marks at={[[300, 40], [200, 30]]} />
    </g>
  );
}

function Audio() {
  return (
    <g>
      <Shadow>
        <rect x={62} y={24} width={104} height={152} rx={14} />
      </Shadow>
      <rect x={62} y={24} width={104} height={152} rx={14} fill={C.surface2} {...ol} />
      <circle cx={114} cy={60} r={16} fill={C.surface} {...ol} />
      <circle cx={114} cy={60} r={6} fill={C.ink} />
      <circle cx={114} cy={122} r={36} fill={C.surface} {...ol} />
      <circle cx={114} cy={122} r={26} fill={C.signalInk} {...ol} />
      <circle cx={114} cy={122} r={11} fill={C.signal} {...ol} />
      <circle cx={146} cy={38} r={3.5} fill={C.ok} />
      <g fill="none" strokeLinecap="round">
        <path d={arc(150, 104, 48, 50, 130)} stroke={C.ink} strokeWidth={11} />
        <path d={arc(150, 104, 48, 50, 130)} stroke={C.signal} strokeWidth={6} />
        <path d={arc(150, 104, 72, 54, 126)} stroke={C.ink} strokeWidth={11} />
        <path d={arc(150, 104, 72, 54, 126)} stroke={C.ok} strokeWidth={6} />
        <path d={arc(150, 104, 96, 58, 122)} stroke={C.muted} strokeWidth={3} strokeDasharray="2 9" />
      </g>
      <g {...ol} strokeWidth={2}>
        <rect x={34} y={140} width={8} height={30} rx={2} fill={C.ok} />
        <rect x={22} y={122} width={8} height={48} rx={2} fill={C.signal} />
        <rect x={10} y={150} width={8} height={20} rx={2} fill={C.ok} />
      </g>
      <Sparkle x={278} y={40} r={8} />
      <Marks at={[[290, 172], [28, 40]]} />
    </g>
  );
}

function Wifi() {
  const cx = 150, cy = 100;
  return (
    <g>
      <g fill="none" strokeLinecap="round">
        {[
          [22, C.signal],
          [44, C.signal],
          [66, C.ok],
        ].map(([r, col]) => (
          <g key={r as number}>
            <path d={arc(cx, cy, r as number, -45, 45)} stroke={C.ink} strokeWidth={12} />
            <path d={arc(cx, cy, r as number, -45, 45)} stroke={col as string} strokeWidth={7} />
          </g>
        ))}
      </g>
      <circle cx={cx} cy={cy} r={7} fill={C.signal} {...ol} />
      <Tube d="M98 124 L84 70" color={C.surface2} width={7} />
      <Tube d="M202 124 L216 70" color={C.surface2} width={7} />
      <circle cx={83} cy={66} r={6} fill={C.signal} {...ol} />
      <circle cx={217} cy={66} r={6} fill={C.signal} {...ol} />
      <Shadow>
        <rect x={70} y={120} width={160} height={44} rx={12} />
      </Shadow>
      <rect x={70} y={120} width={160} height={44} rx={12} fill={C.surface2} {...ol} />
      <path d="M84 132 H216" stroke={C.line} strokeWidth={2} strokeLinecap="round" />
      {[C.ok, C.ok, C.signal, C.surface].map((col, i) => (
        <circle key={i} cx={96 + i * 18} cy={148} r={4.5} fill={col} {...ol} strokeWidth={1.8} />
      ))}
      <rect x={180} y={143} width={34} height={10} rx={5} fill={C.surface} {...ol} strokeWidth={2} />
      <g {...ol} strokeWidth={2}>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={250 + i * 13} y={150 - (i + 1) * 12} width={9} height={(i + 1) * 12} rx={2} fill={i < 3 ? C.ok : C.surface} />
        ))}
      </g>
      <Sparkle x={42} y={44} r={8} />
      <Marks at={[[36, 160], [290, 40]]} />
    </g>
  );
}

const VARIANTS: Record<SpotName, () => ReactNode> = {
  dial: Dial,
  pixels: Pixels,
  versus: Versus,
  console: Console,
  chip: Chip,
  gpu: Gpu,
  calculator: Calculator,
  keys: Keys,
  audio: Audio,
  wifi: Wifi,
};

export default function SpotArt({ name, className, title }: { name: SpotName; className?: string; title?: string | true }) {
  const draw = VARIANTS[name] ?? Dial;
  return (
    <ArtSvg viewBox="0 0 320 200" className={className} title={title === true ? LABELS[name] : title}>
      {draw()}
    </ArtSvg>
  );
}
