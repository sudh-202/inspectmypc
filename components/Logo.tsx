export default function Logo({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <rect width="120" height="120" rx="24" fill="currentColor" />
      <rect x="18" y="22" width="66" height="46" rx="8" fill="var(--bg)" />
      <rect x="25" y="29" width="52" height="32" rx="4" fill="currentColor" />
      <rect x="44" y="68" width="14" height="10" fill="var(--bg)" />
      <rect x="32" y="78" width="38" height="7" rx="3.5" fill="var(--bg)" />
      <rect x="70" y="54" width="32" height="48" rx="8" fill="var(--accent)" />
      <rect x="76" y="61" width="20" height="30" rx="3" fill="var(--bg)" />
    </svg>
  );
}
