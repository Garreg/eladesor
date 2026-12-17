export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-ink ${className}`}>
      <svg viewBox="0 0 40 40" className="h-7 w-7 text-mark" aria-hidden="true">
        <path fill="currentColor" d="M9 3h31l-7 7H2zm0 13h26l-7 7H2zm0 13h31l-7 7H2z" />
      </svg>
      <span className="text-[1.05rem] font-medium tracking-[-0.04em]">Eladesor</span>
    </span>
  );
}
