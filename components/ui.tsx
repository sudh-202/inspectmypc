import type { ReactNode } from "react";

export function Panel({ title, children, className = "", actions }: { title?: ReactNode; children: ReactNode; className?: string; actions?: ReactNode }) {
  return (
    <div className={`rounded-xl border border-line bg-surface p-4 sm:p-5 ${className}`}>
      {(title || actions) && (
        <div className="mb-3 flex items-center justify-between gap-3">
          {title && <h2 className="text-[0.95rem] font-semibold leading-tight">{title}</h2>}
          {actions}
        </div>
      )}
      {children}
    </div>
  );
}

export function Stat({ label, value, sub, mono = true }: { label: ReactNode; value: ReactNode; sub?: ReactNode; mono?: boolean }) {
  return (
    <div className="min-w-0 rounded-lg border border-line bg-bg/60 px-3.5 py-3">
      <p className="text-xs text-muted">{label}</p>
      <p className={`mt-1 break-words text-[1.05rem] font-medium leading-snug ${mono ? "font-mono tabular" : ""}`}>{value ?? "—"}</p>
      {sub && <p className="mt-0.5 text-xs text-muted">{sub}</p>}
    </div>
  );
}

export function Row({ label, value, mono = true }: { label: ReactNode; value: ReactNode; mono?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line py-2 last:border-0">
      <dt className="shrink-0 text-sm text-muted">{label}</dt>
      <dd className={`min-w-0 break-words text-right text-sm font-medium ${mono ? "font-mono" : ""}`}>{value ?? "—"}</dd>
    </div>
  );
}

export type Tone = "ok" | "warn" | "bad" | "neutral" | "accent";

const TONES: Record<Tone, string> = {
  ok: "bg-ok-soft text-ok",
  warn: "bg-warn-soft text-warn",
  bad: "bg-bad-soft text-bad",
  neutral: "bg-surface-2 text-muted",
  accent: "bg-accent-soft text-accent",
};

export function Badge({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${TONES[tone]}`}>{children}</span>;
}

export function Button({
  children, onClick, variant = "primary", disabled, type = "button", className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "danger";
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
}) {
  const v =
    variant === "primary"
      ? "bg-accent text-on-accent hover:brightness-110"
      : variant === "danger"
        ? "bg-bad text-white hover:opacity-90"
        : "border border-line bg-surface hover:bg-surface-2";
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${v} ${className}`}
    >
      {children}
    </button>
  );
}

export function Note({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  const border = tone === "ok" ? "border-ok/30" : tone === "warn" ? "border-warn/30" : tone === "bad" ? "border-bad/30" : "border-line";
  return <div className={`rounded-xl border ${border} ${TONES[tone]} px-4 py-3 text-sm leading-relaxed`}>{children}</div>;
}

export function Meter({ value, max = 100, tone = "accent" }: { value: number; max?: number; tone?: Tone }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const bar = tone === "ok" ? "bg-ok" : tone === "warn" ? "bg-warn" : tone === "bad" ? "bg-bad" : "bg-accent";
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-surface-2" role="meter" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={max}>
      <div className={`h-full rounded-full ${bar} transition-[width] duration-300`} style={{ width: `${pct}%` }} />
    </div>
  );
}
