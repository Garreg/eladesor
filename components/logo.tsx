export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-ink ${className}`}>
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d="M16 5.2 26.2 11.1v9.8L16 26.8 5.8 20.9v-9.8L16 5.2z" />
          <path d="M16 5.2v9.7L5.8 20.9M16 14.9 26.2 20.9M16 14.9v11.9" />
        </g>
      </svg>
      <span className="text-[1.05rem] font-medium tracking-[-0.03em]">Eladesor</span>
    </span>
  );
}
