"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Panel, Stat, Button, Note, Badge } from "@/components/ui";

/* ---------------- Keyboard ---------------- */

type K = [code: string, label: string, w?: number];
const GAP: K = ["", "", 0.5];

const MAIN: K[][] = [
  [["Escape", "Esc"], ["", "", 1], ["F1", "F1"], ["F2", "F2"], ["F3", "F3"], ["F4", "F4"], ["", "", 0.5], ["F5", "F5"], ["F6", "F6"], ["F7", "F7"], ["F8", "F8"], ["", "", 0.5], ["F9", "F9"], ["F10", "F10"], ["F11", "F11"], ["F12", "F12"]],
  [["Backquote", "`"], ["Digit1", "1"], ["Digit2", "2"], ["Digit3", "3"], ["Digit4", "4"], ["Digit5", "5"], ["Digit6", "6"], ["Digit7", "7"], ["Digit8", "8"], ["Digit9", "9"], ["Digit0", "0"], ["Minus", "-"], ["Equal", "="], ["Backspace", "Backspace", 2]],
  [["Tab", "Tab", 1.5], ["KeyQ", "Q"], ["KeyW", "W"], ["KeyE", "E"], ["KeyR", "R"], ["KeyT", "T"], ["KeyY", "Y"], ["KeyU", "U"], ["KeyI", "I"], ["KeyO", "O"], ["KeyP", "P"], ["BracketLeft", "["], ["BracketRight", "]"], ["Backslash", "\\", 1.5]],
  [["CapsLock", "Caps", 1.75], ["KeyA", "A"], ["KeyS", "S"], ["KeyD", "D"], ["KeyF", "F"], ["KeyG", "G"], ["KeyH", "H"], ["KeyJ", "J"], ["KeyK", "K"], ["KeyL", "L"], ["Semicolon", ";"], ["Quote", "'"], ["Enter", "Enter", 2.25]],
  [["ShiftLeft", "Shift", 2.25], ["KeyZ", "Z"], ["KeyX", "X"], ["KeyC", "C"], ["KeyV", "V"], ["KeyB", "B"], ["KeyN", "N"], ["KeyM", "M"], ["Comma", ","], ["Period", "."], ["Slash", "/"], ["ShiftRight", "Shift", 2.75]],
  [["ControlLeft", "Ctrl", 1.25], ["MetaLeft", "Win/⌘", 1.25], ["AltLeft", "Alt", 1.25], ["Space", "Space", 6.25], ["AltRight", "Alt", 1.25], ["MetaRight", "Win/⌘", 1.25], ["ContextMenu", "Menu", 1.25], ["ControlRight", "Ctrl", 1.25]],
];
const NAV: K[][] = [
  [["PrintScreen", "PrtSc"], ["ScrollLock", "ScrLk"], ["Pause", "Pause"]],
  [["Insert", "Ins"], ["Home", "Home"], ["PageUp", "PgUp"]],
  [["Delete", "Del"], ["End", "End"], ["PageDown", "PgDn"]],
  [GAP],
  [["", "", 1], ["ArrowUp", "↑"], ["", "", 1]],
  [["ArrowLeft", "←"], ["ArrowDown", "↓"], ["ArrowRight", "→"]],
];
const PAD: K[][] = [
  [GAP],
  [["NumLock", "Num"], ["NumpadDivide", "/"], ["NumpadMultiply", "*"], ["NumpadSubtract", "-"]],
  [["Numpad7", "7"], ["Numpad8", "8"], ["Numpad9", "9"], ["NumpadAdd", "+"]],
  [["Numpad4", "4"], ["Numpad5", "5"], ["Numpad6", "6"], ["", "", 1]],
  [["Numpad1", "1"], ["Numpad2", "2"], ["Numpad3", "3"], ["NumpadEnter", "Ent"]],
  [["Numpad0", "0", 2], ["NumpadDecimal", "."], ["", "", 1]],
];
const ALL_CODES = [...MAIN, ...NAV, ...PAD].flat().map((k) => k[0]).filter(Boolean);
const U = 2.6; // rem per key unit

function KeyRows({ rows, down, tested }: { rows: K[][]; down: Set<string>; tested: Set<string> }) {
  return (
    <div className="space-y-1">
      {rows.map((r, i) => (
        <div key={i} className="flex gap-1">
          {r.map(([code, label, w = 1], j) =>
            code ? (
              <div
                key={code}
                className={`kbd-key flex h-10 shrink-0 items-center justify-center rounded-md border text-[11px] font-medium ${
                  down.has(code) ? "border-accent bg-accent text-on-accent" : tested.has(code) ? "border-ok/40 bg-ok-soft text-ok" : "border-line bg-surface text-muted"
                }`}
                style={{ width: `${w * U + (w - 1) * 0.25}rem` }}
              >
                {label}
              </div>
            ) : (
              <div key={`g${j}`} className="h-10 shrink-0" style={{ width: `${w * U}rem` }} />
            ),
          )}
        </div>
      ))}
    </div>
  );
}

interface KeyLog { key: string; code: string; t: number; type: "down" | "up"; repeat: boolean }

export function KeyboardTester() {
  const [down, setDown] = useState<Set<string>>(new Set());
  const [tested, setTested] = useState<Set<string>>(new Set());
  const [maxRollover, setMaxRollover] = useState(0);
  const [log, setLog] = useState<KeyLog[]>([]);
  const [chatter, setChatter] = useState<Record<string, number>>({});
  const [capture, setCapture] = useState(true);
  const lastUp = useRef<Record<string, number>>({});
  const downRef = useRef<Set<string>>(new Set());

  const onDown = useCallback((e: KeyboardEvent) => {
    if (capture && !(e.metaKey && e.code === "KeyR") && !(e.ctrlKey && e.code === "KeyR")) e.preventDefault();
    const code = e.code || e.key;
    const now = performance.now();
    if (!e.repeat && lastUp.current[code] && now - lastUp.current[code] < 30) {
      setChatter((c) => ({ ...c, [code]: (c[code] ?? 0) + 1 }));
    }
    downRef.current.add(code);
    setDown(new Set(downRef.current));
    setMaxRollover((m) => Math.max(m, downRef.current.size));
    setTested((t) => (t.has(code) ? t : new Set(t).add(code)));
    setLog((l) => [{ key: e.key, code, t: now, type: "down" as const, repeat: e.repeat }, ...l].slice(0, 12));
  }, [capture]);

  const onUp = useCallback((e: KeyboardEvent) => {
    if (capture) e.preventDefault();
    const code = e.code || e.key;
    lastUp.current[code] = performance.now();
    downRef.current.delete(code);
    setDown(new Set(downRef.current));
    setLog((l) => [{ key: e.key, code, t: performance.now(), type: "up" as const, repeat: false }, ...l].slice(0, 12));
  }, [capture]);

  useEffect(() => {
    const blur = () => { downRef.current.clear(); setDown(new Set()); };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", blur);
    };
  }, [onDown, onUp]);

  const testedOnLayout = ALL_CODES.filter((c) => tested.has(c)).length;
  const chatterKeys = Object.entries(chatter);
  return (
    <div className="space-y-4">
      <Panel>
        <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="Keys tested" value={`${testedOnLayout} / ${ALL_CODES.length}`} />
          <Stat label="Held right now" value={down.size} />
          <Stat label="Max held at once" value={maxRollover} sub="Rollover reached" />
          <Stat label="Chatter events" value={chatterKeys.reduce((s, [, n]) => s + n, 0)} sub="Re-press under 30 ms" />
        </div>
        <div className="overflow-x-auto pb-2">
          <div className="flex w-max gap-4">
            <KeyRows rows={MAIN} down={down} tested={tested} />
            <KeyRows rows={NAV} down={down} tested={tested} />
            <KeyRows rows={PAD} down={down} tested={tested} />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button variant="secondary" onClick={() => { setTested(new Set()); setMaxRollover(0); setLog([]); setChatter({}); }}>Reset</Button>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={capture} onChange={(e) => setCapture(e.target.checked)} />
            Block browser shortcuts while testing (Tab, Space, F-keys)
          </label>
        </div>
        <p className="mt-2 text-xs text-muted">Some keys never reach a web page: Windows/Fn combinations, the Print Screen key on some systems, and media keys the OS handles. Ctrl+W and Cmd+Q can still close the tab.</p>
      </Panel>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Last events">
          {log.length === 0 ? <p className="text-sm text-muted">Press any key.</p> : (
            <table className="w-full text-sm">
              <thead className="text-left text-muted"><tr><th className="pb-1 font-medium">Event</th><th className="font-medium">key</th><th className="font-medium">code</th></tr></thead>
              <tbody className="font-mono">
                {log.map((l, i) => (
                  <tr key={i} className="border-t border-line">
                    <td className="py-1">{l.type}{l.repeat ? " (repeat)" : ""}</td>
                    <td>{l.key === " " ? "Space" : l.key}</td>
                    <td>{l.code}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Panel>
        <Panel title="Chatter / double-typing">
          {chatterKeys.length === 0 ? (
            <p className="text-sm text-muted">No chatter detected. If a key types twice when you press it once, tap it 20 to 30 times here; any re-press within 30 ms of release is flagged.</p>
          ) : (
            <ul className="space-y-1">
              {chatterKeys.map(([k, n]) => <li key={k} className="flex justify-between text-sm"><span className="font-mono">{k}</span><Badge tone="warn">{n}×</Badge></li>)}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  );
}

/* ---------------- Mouse ---------------- */

const BTN_NAMES = ["Left", "Middle", "Right", "Back (4)", "Forward (5)"];

export function MouseTest() {
  const [counts, setCounts] = useState([0, 0, 0, 0, 0]);
  const [doubles, setDoubles] = useState([0, 0, 0, 0, 0]);
  const [held, setHeld] = useState<number[]>([]);
  const [wheel, setWheel] = useState({ up: 0, down: 0, left: 0, right: 0 });
  const [hz, setHz] = useState<number | null>(null);
  const [maxHz, setMaxHz] = useState(0);
  const [intervals, setIntervals] = useState<number[]>([]);
  const lastUp = useRef<number[]>([0, 0, 0, 0, 0]);
  const lastDown = useRef<number[]>([0, 0, 0, 0, 0]);
  const moves = useRef<number[]>([]);
  const areaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = areaRef.current;
    if (!el) return;
    const ctx = (e: Event) => e.preventDefault();
    const wh = (e: WheelEvent) => {
      e.preventDefault();
      setWheel((w) => ({
        up: w.up + (e.deltaY < 0 ? 1 : 0), down: w.down + (e.deltaY > 0 ? 1 : 0),
        left: w.left + (e.deltaX < 0 ? 1 : 0), right: w.right + (e.deltaX > 0 ? 1 : 0),
      }));
    };
    const evName = "onpointerrawupdate" in el ? "pointerrawupdate" : "pointermove";
    const mv = (e: Event) => {
      const pe = e as PointerEvent;
      const n = pe.getCoalescedEvents ? Math.max(1, pe.getCoalescedEvents().length) : 1;
      const now = performance.now();
      for (let i = 0; i < n; i++) moves.current.push(now);
    };
    el.addEventListener("contextmenu", ctx);
    el.addEventListener("wheel", wh, { passive: false });
    el.addEventListener(evName, mv);
    const id = setInterval(() => {
      const now = performance.now();
      moves.current = moves.current.filter((t) => now - t < 500);
      if (moves.current.length > 20) {
        const rate = moves.current.length * 2;
        setHz(rate);
        setMaxHz((m) => Math.max(m, rate));
      } else setHz(null);
    }, 250);
    return () => {
      el.removeEventListener("contextmenu", ctx);
      el.removeEventListener("wheel", wh);
      el.removeEventListener(evName, mv);
      clearInterval(id);
    };
  }, []);

  function down(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    e.preventDefault();
    const b = e.button;
    if (b < 0 || b > 4) return;
    const now = performance.now();
    if (lastUp.current[b] && now - lastUp.current[b] < 80) {
      setDoubles((d) => d.map((v, i) => (i === b ? v + 1 : v)));
    }
    if (b === 0 && lastDown.current[0]) setIntervals((iv) => [Math.round(now - lastDown.current[0]), ...iv].slice(0, 8));
    lastDown.current[b] = now;
    setCounts((c) => c.map((v, i) => (i === b ? v + 1 : v)));
    setHeld((h) => [...h, b]);
  }
  function up(e: React.PointerEvent) {
    const b = e.button;
    if (b < 0 || b > 4) return;
    lastUp.current[b] = performance.now();
    setHeld((h) => h.filter((x) => x !== b));
  }

  const suspicious = doubles.some((d) => d > 0);
  return (
    <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
      <Panel>
        <div
          ref={areaRef}
          onPointerDown={down}
          onPointerUp={up}
          onAuxClick={(e) => e.preventDefault()}
          className="flex h-72 select-none touch-none items-center justify-center rounded-xl border-2 border-dashed border-line bg-bg/60 text-center"
          role="application"
          aria-label="Mouse test area"
        >
          <div>
            <p className="text-lg font-medium">Click, scroll and move here</p>
            <p className="mt-1 text-sm text-muted">Every button, the wheel, and side buttons are counted. Right-click menus are blocked inside this box.</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {BTN_NAMES.map((n, i) => <Badge key={n} tone={held.includes(i) ? "accent" : counts[i] ? "ok" : "neutral"}>{n}</Badge>)}
            </div>
          </div>
        </div>
        {suspicious && (
          <div className="mt-4"><Note tone="warn">A second press arrived within 80 ms of releasing the same button. A human can&apos;t click that fast by accident, so this usually means a worn switch that double-clicks (&quot;chatter&quot;). Test a few more times to confirm.</Note></div>
        )}
        <div className="mt-4"><Button variant="secondary" onClick={() => { setCounts([0, 0, 0, 0, 0]); setDoubles([0, 0, 0, 0, 0]); setWheel({ up: 0, down: 0, left: 0, right: 0 }); setIntervals([]); setMaxHz(0); }}>Reset</Button></div>
      </Panel>
      <div className="space-y-4">
        <Panel title="Buttons">
          <table className="w-full text-sm">
            <thead className="text-left text-muted"><tr><th className="pb-1 font-medium">Button</th><th className="font-medium">Clicks</th><th className="font-medium">Fast doubles</th></tr></thead>
            <tbody className="font-mono">
              {BTN_NAMES.map((n, i) => (
                <tr key={n} className="border-t border-line">
                  <td className="py-1.5 font-sans">{n}</td>
                  <td>{counts[i]}</td>
                  <td className={doubles[i] ? "text-warn" : ""}>{doubles[i]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {intervals.length > 0 && <p className="mt-3 text-xs text-muted">Recent left-click gaps (ms): <span className="font-mono">{intervals.join(", ")}</span></p>}
        </Panel>
        <div className="grid grid-cols-2 gap-3">
          <Stat label="Polling rate" value={hz ? `~${hz} Hz` : "—"} sub="Move the mouse fast in circles" />
          <Stat label="Highest seen" value={maxHz ? `~${maxHz} Hz` : "—"} />
          <Stat label="Wheel up / down" value={`${wheel.up} / ${wheel.down}`} />
          <Stat label="Tilt left / right" value={`${wheel.left} / ${wheel.right}`} />
        </div>
      </div>
    </div>
  );
}
