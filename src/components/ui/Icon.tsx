import type { ReactNode } from "react";

export type IconName =
  | "bolt"
  | "terminal"
  | "menu"
  | "close"
  | "sun"
  | "moon"
  | "verified"
  | "palette"
  | "speed"
  | "diamond"
  | "wallet"
  | "headset"
  | "shield"
  | "phone"
  | "globe"
  | "grid"
  | "server"
  | "chat"
  | "send"
  | "mail"
  | "code"
  | "check"
  | "alert"
  | "arrow"
  | "users"
  | "clock"
  | "rocket"
  | "copy"
  | "hub"
  | "wifiOff"
  | "refresh"
  | "database";

const GLYPHS: Record<IconName, ReactNode> = {
  bolt: (
    <path
      d="M13.4 2.4 4.9 13.5h5.8L9.1 21.6l9.4-12h-6l1.4-7.2Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  terminal: <path d="m5 8 4 4-4 4M12.5 16H19" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4" />
    </>
  ),
  moon: <path d="M20 14.4A8.6 8.6 0 0 1 9.6 4a8.6 8.6 0 1 0 10.4 10.4Z" />,
  verified: (
    <>
      <path d="M12 3.2 19 6v5.4c0 4.3-2.9 7.2-7 9.4-4.1-2.2-7-5.1-7-9.4V6l7-2.8Z" />
      <path d="m8.6 12.1 2.4 2.4 4.5-4.8" />
    </>
  ),
  palette: (
    <>
      <path d="M12 21a9 9 0 1 1 9-9c0 2.2-1.8 3.4-3.6 3.4h-1.6a2 2 0 0 0-1.5 3.3c.6.7.2 2.3-2.3 2.3Z" />
      <circle cx="8" cy="10.2" r="1" />
      <circle cx="12" cy="7.6" r="1" />
      <circle cx="16" cy="10.2" r="1" />
    </>
  ),
  speed: (
    <>
      <path d="M20.5 15.5a8.5 8.5 0 1 0-17 0" />
      <path d="m12 14.6 4.2-4.6" />
      <circle cx="12" cy="15.2" r="1.3" />
    </>
  ),
  diamond: (
    <>
      <path d="m12 3 4.6 5.2L12 21 7.4 8.2 12 3Z" />
      <path d="M7.4 8.2h9.2" />
    </>
  ),
  wallet: (
    <>
      <path d="M4 8.6A2.6 2.6 0 0 1 6.6 6H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6.6A2.6 2.6 0 0 1 4 16.4V8.6Z" />
      <path d="M4 9.2h14.5" />
      <path d="M16 12.5h4" />
    </>
  ),
  headset: (
    <>
      <path d="M4 13.2v-1.4a8 8 0 0 1 16 0v1.4" />
      <path d="M4 13.2h2.4v4.2H5.4A1.4 1.4 0 0 1 4 16V13.2Z" />
      <path d="M20 13.2h-2.4v4.2H19a1.4 1.4 0 0 0 1-1.4v-2.8Z" />
      <path d="M17.6 17.4v.6a2.2 2.2 0 0 1-2.2 2.2H12" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.2 19 6v5.4c0 4.3-2.9 7.2-7 9.4-4.1-2.2-7-5.1-7-9.4V6l7-2.8Z" />
      <path d="M12 8.6v4.4" />
      <path d="M12 15.8h.01" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="2.6" width="10" height="18.8" rx="2.6" />
      <path d="M11 18.4h2" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M3.4 12h17.2" />
      <path d="M12 3.4c2.2 2.3 3.3 5.2 3.3 8.6S14.2 18.3 12 20.6c-2.2-2.3-3.3-5.2-3.3-8.6S9.8 5.7 12 3.4Z" />
    </>
  ),
  grid: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.6" />
      <rect x="13" y="4" width="7" height="7" rx="1.6" />
      <rect x="4" y="13" width="7" height="7" rx="1.6" />
      <rect x="13" y="13" width="7" height="7" rx="1.6" />
    </>
  ),
  server: (
    <>
      <rect x="4" y="4" width="16" height="6.4" rx="2" />
      <rect x="4" y="13.6" width="16" height="6.4" rx="2" />
      <path d="M8 7.2h.01M8 16.8h.01" />
    </>
  ),
  chat: (
    <path d="M20.5 11.8a8.4 8.4 0 0 1-12.3 7.5L4 21l1.6-4.1A8.5 8.5 0 1 1 20.5 11.8Z" />
  ),
  send: (
    <path d="M21 3 10.6 13.4M21 3l-6.7 18-3.7-7.6L3 9.7 21 3Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.4" />
      <path d="m4.2 7.2 7.8 5.6 7.8-5.6" />
    </>
  ),
  code: <path d="m8 8-4 4 4 4M16 8l4 4-4 4" />,
  check: <path d="m5 12.4 4.6 4.6L19 7" />,
  alert: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.6v5.2M12 16.2h.01" />
    </>
  ),
  arrow: <path d="M19.5 12h-15M10.5 6 4.5 12l6 6" />,
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
      <path d="M16 5.6a3.2 3.2 0 0 1 0 6.3" />
      <path d="M17.4 14.8c2 .5 3.4 2.3 3.4 4.7" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7.4V12l3.2 2" />
    </>
  ),
  rocket: (
    <>
      <path d="M14.5 4.5c3 1 4.5 2.5 5.5 5.5-3.6 5.4-8 8.4-12 9.6l-3-3c1.2-4 4.2-8.5 9.5-12.1Z" />
      <circle cx="15" cy="9" r="1.6" />
      <path d="m6 18-2 2" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2.4" />
      <path d="M15 5.4A2.4 2.4 0 0 0 12.6 3H5.4A2.4 2.4 0 0 0 3 5.4v7.2A2.4 2.4 0 0 0 5.4 15" />
    </>
  ),
  hub: (
    <>
      <circle cx="12" cy="12" r="2.6" />
      <circle cx="12" cy="4.4" r="1.8" />
      <circle cx="5.4" cy="17" r="1.8" />
      <circle cx="18.6" cy="17" r="1.8" />
      <path d="M12 6.2v3.2M10 13.6 6.8 15.9M14 13.6l3.2 2.3" />
    </>
  ),
  wifiOff: (
    <>
      <path d="m3 4 18 16" />
      <path d="M8.4 11.3a9 9 0 0 1 3.2-1.6M4.6 8.2a13.4 13.4 0 0 1 4.2-2.4M15.2 9.9a9 9 0 0 1 4 2.4M19.4 8.2a13.4 13.4 0 0 0-3.3-2" />
      <path d="M12 18.6h.01" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 12a8 8 0 1 1-2.6-5.9" />
      <path d="M20 4v4.4h-4.4" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="6" rx="7.4" ry="3" />
      <path d="M4.6 6v6c0 1.7 3.3 3 7.4 3s7.4-1.3 7.4-3V6" />
      <path d="M4.6 12v6c0 1.7 3.3 3 7.4 3s7.4-1.3 7.4-3v-6" />
    </>
  ),
};

export function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {GLYPHS[name]}
    </svg>
  );
}
