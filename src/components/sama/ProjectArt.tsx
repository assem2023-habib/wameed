import { useId, type CSSProperties } from "react";

/**
 * فنّ افتراضي لكل مشروع: مشهد متدرّج بلون المشروع (--h) بدل صور لقطات الشاشة.
 * يُستبدل لاحقًا بصورة WebP 800×480 عند توفّرها.
 */
export function ProjectArt({
  hue,
  className,
  style,
}: {
  hue: number;
  className?: string;
  style?: CSSProperties;
}) {
  const raw = useId();
  const gradient = `art-${raw.replace(/[:]/g, "")}`;
  const screen = `hsl(${hue} 95% 62%)`;

  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={`hsl(${hue} 75% 38%)`} />
          <stop offset="1" stopColor={`hsl(${(hue + 55) % 360} 70% 22%)`} />
        </linearGradient>
      </defs>

      <rect width="400" height="240" fill={`url(#${gradient})`} />
      <circle cx="330" cy="40" r="90" fill="rgba(255,255,255,.07)" />
      <circle cx="60" cy="210" r="70" fill="rgba(255,255,255,.05)" />

      <rect x="148" y="12" width="104" height="216" rx="18" fill="rgb(8,14,38)" stroke="rgba(255,255,255,.3)" strokeWidth="1.5" />
      <rect x="186" y="17" width="28" height="6" rx="3" fill="rgba(0,0,0,.8)" />
      <rect x="158" y="34" width="44" height="5" rx="2.5" fill="rgba(255,255,255,.5)" />
      <rect x="158" y="44" width="26" height="4" rx="2" fill="rgba(255,255,255,.28)" />
      <rect x="176" y="62" width="66" height="22" rx="8" fill={screen} />
      <rect x="184" y="70" width="48" height="4" rx="2" fill="rgba(8,14,38,.7)" />
      <rect x="158" y="92" width="70" height="30" rx="8" fill="rgba(255,255,255,.14)" />
      <rect x="165" y="100" width="52" height="4" rx="2" fill="rgba(255,255,255,.35)" />
      <rect x="165" y="108" width="36" height="4" rx="2" fill="rgba(255,255,255,.25)" />
      <rect x="172" y="130" width="70" height="30" rx="8" fill={screen} />
      <rect x="179" y="138" width="54" height="4" rx="2" fill="rgba(8,14,38,.7)" />
      <rect x="179" y="146" width="30" height="4" rx="2" fill="rgba(8,14,38,.5)" />
      <rect x="158" y="168" width="86" height="4" rx="2" fill="rgba(255,255,255,.18)" />
      <rect x="158" y="178" width="60" height="4" rx="2" fill="rgba(255,255,255,.12)" />
      <rect x="158" y="196" width="40" height="14" rx="7" fill="rgba(255,255,255,.22)" />
    </svg>
  );
}
