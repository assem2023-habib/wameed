/** برق منفصل عند منتصفه: علامة المسار المفقود. */
export function FractureMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`h-full w-full text-accent drop-shadow-[0_0_12px_var(--accent-glow)] ${className}`}
    >
      <circle
        cx="60"
        cy="60"
        r="54"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="2"
        strokeDasharray="6 6"
      />
      <path
        d="M66 14L40 54H58L50 68"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <path
        d="M68 62L60 76H78L52 108"
        stroke="var(--danger-ink)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <circle cx="56" cy="64" r="3" fill="var(--danger-ink)" />
      <path
        d="M48 58L42 54M72 70L78 74"
        stroke="var(--danger-ink)"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}
