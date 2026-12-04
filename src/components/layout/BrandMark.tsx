export function BrandEmblem({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <polygon
        className="emblem-outline"
        points="30,4 70,4 96,30 96,70 70,96 30,96 4,70 4,30"
        fill="var(--wameed-royal)"
        stroke="var(--wameed-neon)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <polygon
        points="50,4 70,4 96,30 96,50 50,50"
        fill="#181e36"
        opacity="0.55"
      />
      <polygon
        points="50,50 96,50 70,96 50,96"
        fill="var(--wameed-night)"
        opacity="0.7"
      />
      <polygon
        points="30,4 50,4 50,50 4,50 4,30"
        fill="var(--wameed-royal)"
        opacity="0.35"
      />
      <path
        className="emblem-bolt"
        d="M54 18L32 52h16l-8 30 28-36H52l8-28z"
        fill="var(--wameed-neon)"
      />
      <path
        d="M54 18L44 40h12l-6 22 18-24H52l8-20z"
        fill="var(--wameed-snow)"
        opacity="0.9"
      />
    </svg>
  );
}

export function BrandLockup({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <span className={`flex items-center gap-2.5 ${className ?? ""}`}>
      <span className="brand-tile shrink-0">
        <BrandEmblem className="h-10 w-10 drop-shadow-[0_0_10px_var(--accent-glow)]" />
      </span>
      <span className="flex flex-col items-start gap-1">
        <span className="flex items-baseline gap-2">
          <span className="text-lg font-black leading-none text-ink">{name}</span>
          <span
            dir="ltr"
            className="font-mono text-[8px] font-medium uppercase leading-none tracking-[0.22em] text-accent"
          >
            Wameed
          </span>
        </span>
        <span
          aria-hidden="true"
          className="h-0.5 w-full rounded-full bg-accent shadow-[0_0_10px_var(--accent-glow)]"
        />
      </span>
    </span>
  );
}
