"use client";

import Link from "@/components/Link";
import { useMemo, useState } from "react";
import { Panel, Stat, Note, Badge } from "@/components/ui";
import {
  UNITS, SPEEDS, unitById, parseDecimal, toBytes, fromBytes, formatFrac, formatBytesExact, windowsStyle, mul, isZero,
  transferSeconds, formatDuration, type Frac,
} from "./storage-math";

const inputCls = "w-full rounded-lg border border-line bg-bg px-3 py-2 font-mono text-sm tabular outline-none focus:border-accent";
const selectCls = "rounded-lg border border-line bg-bg px-3 py-2 text-sm outline-none focus:border-accent";

function UnitSelect({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className={selectCls}>
      <option value="bit">bits</option>
      <option value="B">B (bytes)</option>
      <optgroup label="Decimal (powers of 1,000)">
        {UNITS.filter((u) => u.family === "decimal").map((u) => <option key={u.id} value={u.id}>{u.id}</option>)}
      </optgroup>
      <optgroup label="Binary (powers of 1,024)">
        {UNITS.filter((u) => u.family === "binary").map((u) => <option key={u.id} value={u.id}>{u.id}</option>)}
      </optgroup>
    </select>
  );
}

const PRESETS: [string, string][] = [["128", "GB"], ["256", "GB"], ["512", "GB"], ["1", "TB"], ["2", "TB"], ["4", "TB"]];

function Converter() {
  const [val, setVal] = useState("1");
  const [unit, setUnit] = useState("TB");
  const parsed = parseDecimal(val);
  const bytes: Frac | null = parsed ? toBytes(parsed, unitById(unit)) : null;
  const win = bytes && !isZero(bytes) ? windowsStyle(bytes) : null;
  const pairs: [string, string][] = [["KB", "KiB"], ["MB", "MiB"], ["GB", "GiB"], ["TB", "TiB"], ["PB", "PiB"]];
  const cell = (b: Frac, id: string) => <span className="font-mono tabular break-all">{formatBytesExact(fromBytes(b, unitById(id)))}</span>;

  return (
    <Panel title="Convert a capacity">
      <div className="flex flex-wrap items-end gap-3">
        <label className="min-w-[8rem] flex-1 text-sm">
          <span className="mb-1 block text-muted">Amount</span>
          <input inputMode="decimal" value={val} onChange={(e) => setVal(e.target.value)} className={inputCls} aria-invalid={!parsed} />
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-muted">Unit</span>
          <UnitSelect value={unit} onChange={setUnit} label="Unit" />
        </label>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {PRESETS.map(([v, u]) => (
          <button key={v + u} onClick={() => { setVal(v); setUnit(u); }} className="rounded-full border border-line bg-surface px-3 py-1 text-xs hover:bg-surface-2">{v} {u}</button>
        ))}
      </div>

      {!parsed && <div className="mt-4"><Note tone="warn">Enter a number such as 1, 512 or 1.5.</Note></div>}
      {bytes && win && (
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <Stat label="Exact size in bytes" value={formatBytesExact(bytes, 0)} />
          <Stat label="Windows would show roughly" value={`${formatFrac(win.value).text} ${win.label}`} sub="Binary maths with decimal labels" />
          <Stat
            label="Same size, honest labels"
            value={`${formatFrac(win.value).text} ${win.label === "bytes" ? "bytes" : win.label.replace("B", "iB")}`}
            sub={win.label === "bytes" ? undefined : "What Windows is really counting"}
          />
        </div>
      )}

      {bytes && (
        <div className="mt-5 overflow-x-auto rounded-lg border border-line">
          <table className="w-full min-w-[34rem] text-sm">
            <thead>
              <tr className="bg-surface-2 text-left text-xs text-muted">
                <th className="px-3 py-2 font-medium">Size</th>
                <th className="px-3 py-2 font-medium">Decimal (SI, powers of 1,000)</th>
                <th className="px-3 py-2 font-medium">Binary (IEC, powers of 1,024)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-line">
                <td className="px-3 py-2 text-muted">Bits</td>
                <td colSpan={2} className="px-3 py-2">{cell(bytes, "bit")} bit</td>
              </tr>
              <tr className="border-t border-line">
                <td className="px-3 py-2 text-muted">Bytes</td>
                <td colSpan={2} className="px-3 py-2">{cell(bytes, "B")} B</td>
              </tr>
              {pairs.map(([d, b]) => (
                <tr key={d} className="border-t border-line">
                  <td className="px-3 py-2 text-muted">{unitById(d).name.split(" ")[0]} / {unitById(b).name.split(" ")[0]}</td>
                  <td className="px-3 py-2">{cell(bytes, d)} {d}</td>
                  <td className="px-3 py-2">{cell(bytes, b)} {b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-3 text-xs text-muted">Values are exact. A leading ≈ means the number goes on past the digits shown. Bits assume 8 bits per byte.</p>
    </Panel>
  );
}

function DriveTable() {
  const rows = useMemo(
    () =>
      PRESETS.map(([v, u]) => {
        const bytes = toBytes(parseDecimal(v)!, unitById(u));
        const w = windowsStyle(bytes);
        const nominal = Number(v);
        const shown = Number(w.value.n) / Number(w.value.d);
        const unitBin = u === "TB" ? "TiB" : "GiB";
        return {
          key: v + u,
          marketed: `${v} ${u}`,
          bytes: formatFrac(bytes, 0).text,
          binary: `${formatFrac(fromBytes(bytes, unitById(unitBin))).text} ${unitBin}`,
          windows: `${formatFrac(w.value).text} ${w.label}`,
          // Windows label (GB/TB) vs the marketed figure, same unit
          smaller: w.label === u ? (1 - shown / nominal) * 100 : null,
        };
      }),
    [],
  );
  return (
    <Panel title="Typical drive sizes, worked out">
      <div className="overflow-x-auto rounded-lg border border-line">
        <table className="w-full min-w-[34rem] text-sm">
          <thead>
            <tr className="bg-surface-2 text-left text-xs text-muted">
              <th className="px-3 py-2 font-medium">On the box</th>
              <th className="px-3 py-2 font-medium">Exact bytes</th>
              <th className="px-3 py-2 font-medium">Binary value</th>
              <th className="px-3 py-2 font-medium">Windows shows</th>
              <th className="px-3 py-2 font-medium">Looks smaller by</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key} className="border-t border-line">
                <td className="px-3 py-2 font-medium">{r.marketed}</td>
                <td className="px-3 py-2 font-mono tabular">{r.bytes}</td>
                <td className="px-3 py-2 font-mono tabular">{r.binary}</td>
                <td className="px-3 py-2 font-mono tabular">{r.windows}</td>
                <td className="px-3 py-2 font-mono tabular">{r.smaller == null ? "—" : `${r.smaller.toFixed(1)}%`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-muted">
        These figures come only from the unit difference, assuming the box number is exact in decimal units. Real drives then lose a little more to the file system,
        reserved areas and any recovery partition, and that amount depends on the drive, the file system and the PC maker, so it isn&apos;t included here. macOS has shown
        decimal units since version 10.6, so the same drive reads close to its box size there.
      </p>
    </Panel>
  );
}

function DownloadTime() {
  const [size, setSize] = useState("5");
  const [sizeUnit, setSizeUnit] = useState("GB");
  const [speed, setSpeed] = useState("100");
  const [speedUnit, setSpeedUnit] = useState("Mbps");
  const s = parseDecimal(size);
  const v = parseDecimal(speed);
  const su = SPEEDS.find((x) => x.id === speedUnit) ?? SPEEDS[1];
  const bytes = s ? toBytes(s, unitById(sizeUnit)) : null;
  const bps = v ? mul(v, su.bps) : null;
  const ok = bytes && bps && !isZero(bps) && !isZero(bytes);
  const secs = ok ? transferSeconds(bytes, bps) : null;
  const inMbps = ok ? formatFrac({ n: bps.n, d: bps.d * BigInt(1000000) }, 2).text : null;
  const inMBps = ok ? formatFrac({ n: bps.n, d: bps.d * BigInt(8000000) }, 2).text : null;
  return (
    <Panel title="Download time calculator">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-1 text-sm text-muted">File size</p>
          <div className="flex gap-2">
            <input aria-label="File size" inputMode="decimal" value={size} onChange={(e) => setSize(e.target.value)} className={inputCls} aria-invalid={!s} />
            <UnitSelect value={sizeUnit} onChange={setSizeUnit} label="File size unit" />
          </div>
        </div>
        <div>
          <p className="mb-1 text-sm text-muted">Connection speed</p>
          <div className="flex gap-2">
            <input aria-label="Speed" inputMode="decimal" value={speed} onChange={(e) => setSpeed(e.target.value)} className={inputCls} aria-invalid={!v} />
            <select aria-label="Speed unit" value={speedUnit} onChange={(e) => setSpeedUnit(e.target.value)} className={`${selectCls} min-w-0`}>
              {SPEEDS.map((x) => <option key={x.id} value={x.id}>{x.label.split(" (")[0]}</option>)}
            </select>
          </div>
        </div>
      </div>
      {secs != null ? (
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <Stat label="Time at full speed" value={formatDuration(secs)} />
          <Stat label="Speed in megabits per second" value={`${inMbps} Mbps`} />
          <Stat label="Speed in megabytes per second" value={`${inMBps} MB/s`} sub="Megabits divided by 8" />
        </div>
      ) : (
        <div className="mt-4"><Note tone="warn">Enter a file size and a speed above zero.</Note></div>
      )}
      <p className="mt-3 text-sm text-muted">
        Lowercase b means bits and uppercase B means bytes, so 100 Mbps is 12.5 MB/s. Internet plans are sold in bits per second, while browsers and file managers usually show bytes.
        This is the best case: real transfers also pay protocol overhead, server limits and Wi-Fi conditions, so expect longer. Measure your actual speed with the{" "}
        <Link className="text-accent underline" href="/internet-speed-analysis/">internet speed test</Link>.
      </p>
    </Panel>
  );
}

export function StorageConverter() {
  return (
    <div className="space-y-4">
      <Note tone="neutral">
        <strong>Why a 1 TB drive shows about 931 GB in Windows:</strong>{" "}the box counts in powers of 1,000 (1 TB = 1,000,000,000,000 bytes), while Windows divides by powers of 1,024 and still writes &quot;GB&quot;.
        The drive isn&apos;t missing anything at this step. <Badge tone="accent">Decimal vs binary</Badge>
      </Note>
      <Converter />
      <DriveTable />
      <DownloadTime />
    </div>
  );
}
