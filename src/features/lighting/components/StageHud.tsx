import { useEffect, useRef, type RefObject } from "react";

import type { StageTelemetry } from "../types";

/** قراءة تقنية حيّة بلا إعادة رسم React؛ للعرض في صفحة التجربة فقط. */
export function StageHud({
  telemetry,
  mobile,
  bloom,
}: {
  telemetry: RefObject<StageTelemetry>;
  mobile: boolean;
  bloom: boolean;
}) {
  const output = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < 120) return;
      last = now;

      const node = output.current;
      if (!node) return;

      const { progress, opacity } = telemetry.current;
      const text = `scroll ${Math.round(progress * 100)}% · vis ${opacity.toFixed(2)} · ${
        mobile ? "mobile" : "desktop"
      } · bloom ${bloom ? "on" : "off"}`;

      if (node.textContent !== text) node.textContent = text;
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [telemetry, mobile, bloom]);

  return (
    <div className="pointer-events-none absolute bottom-4 start-4 z-10 rounded bg-canvas/80 px-2.5 py-1 ring-1 ring-line/60 backdrop-blur-sm">
      <span ref={output} dir="ltr" className="font-mono text-[10px] text-muted" />
    </div>
  );
}
