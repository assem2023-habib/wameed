import { useId } from "react";

/**
 * شعار Cat S: أذنان وذيل حرف S وعين. النسخة الملوّنة تتبع --accent و--accent-2،
 * والنسخة الأحادية ترث currentColor لتناسب وسط دائرة البطاقة.
 */
export function CatSLogo({
  className,
  mono = false,
}: {
  className?: string;
  mono?: boolean;
}) {
  const raw = useId();
  const gradient = `cat-s-${raw.replace(/[:]/g, "")}`;
  const paint = mono ? "currentColor" : `url(#${gradient})`;

  return (
    <svg className={className} viewBox="38 10 44 88" aria-hidden="true" focusable="false">
      {mono ? null : (
        <defs>
          <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: "var(--accent)" }} />
            <stop offset="1" style={{ stopColor: "var(--accent-2)" }} />
          </linearGradient>
        </defs>
      )}

      <g className="s-cat-ear l">
        <path
          d="M 48 34 L 46 12 L 60 28 Z"
          fill={paint}
          stroke={paint}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
      <g className="s-cat-ear r">
        <path
          d="M 62 28 L 78 12 L 74 34 Z"
          fill={paint}
          stroke={paint}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
      <path
        className="s-cat-s"
        d="M 80 46 C 80 26, 42 26, 42 46 C 42 62, 78 62, 78 78 C 78 96, 40 96, 40 78"
        stroke={paint}
        strokeWidth="6.5"
        fill="none"
        strokeLinecap="round"
      />
      <circle className="s-cat-eye" cx="61" cy="44" r="2.8" fill={paint} />
    </svg>
  );
}
