import { useRef } from "react";

import { useBoltCursor } from "./useBoltCursor";

/**
 * المؤشر المخصص لوميض: برق شعار وميض يتبع الماوس، وضربة برق عند النقر.
 * طبقة واحدة في App فتعمل في كل الشاشات. العناصر زخرفية ولا تستقبل المؤشر.
 */
export function CursorLayer() {
  const cursor = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const flash = useRef<HTMLDivElement>(null);

  useBoltCursor({ cursor, canvas, flash });

  return (
    <>
      <div ref={cursor} aria-hidden="true" className="wc-cursor">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <path d="M54 18L32 52h16l-8 30 28-36H52l8-28z" fill="var(--accent)" />
          <path
            d="M54 18L44 40h12l-6 22 18-24H52l8-20z"
            fill="var(--wameed-snow)"
            opacity="0.9"
          />
        </svg>
      </div>
      <canvas ref={canvas} aria-hidden="true" className="wc-canvas" />
      <div ref={flash} aria-hidden="true" className="wc-flash" />
    </>
  );
}
