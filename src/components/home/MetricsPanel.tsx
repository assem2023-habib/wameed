import type { CSSProperties } from "react";

import type { HeroMetric } from "../../content/types";
import { CountUp } from "../motion/CountUp";

export function MetricsPanel({ metrics }: { metrics: HeroMetric[] }) {
  return (
    <dl
      data-reveal
      style={{ "--i": 5, "--reveal-x": "min(55vw, 420px)" } as CSSProperties}
      className="mt-14 grid w-full max-w-4xl grid-cols-2 gap-2 rounded-2xl border border-line/70 bg-panel-soft/90 p-2 backdrop-blur-sm md:grid-cols-4"
    >
      {metrics.map((metric, index) => (
        <div
          key={metric.id}
          className="flex flex-col rounded-xl bg-panel/50 px-4 py-3.5 text-start"
        >
          <dt className="text-xs text-ink/70">{metric.label}</dt>
          <dd className="mt-1">
            <span
              className={`block text-xl font-bold leading-tight tracking-tight ${
                index % 2 === 0 ? "text-accent" : "text-ink"
              }`}
            >
              <CountUp value={metric.value} />
            </span>
            <span className="mt-1 block text-xs leading-5 text-ink/70">
              {metric.note}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
