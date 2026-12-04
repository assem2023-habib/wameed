import type { CSSProperties } from "react";

import type { ProcessStep, SectionCopy } from "../../content/types";

export function ProcessSection({
  copy,
  steps,
}: {
  copy: SectionCopy;
  steps: ProcessStep[];
}) {
  const ordered = [...steps].sort((a, b) => a.order - b.order);

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="scroll-mt-24 border-y border-line/60 bg-panel-soft/60 py-16 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-accent">
            <bdi>Engineering lifecycle</bdi>
          </p>
          <h2
            id="process-title"
            className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl"
          >
            {copy.title}
          </h2>
          <p className="mt-3 text-base leading-8 text-muted">{copy.summary}</p>
        </div>

        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ordered.map((step, index) => (
            <li
              key={step.id}
              data-reveal
              style={
                {
                  "--i": index,
                  "--reveal-x": index % 2 ? "min(-55vw, -420px)" : "min(55vw, 420px)",
                } as CSSProperties
              }
              className="group relative overflow-hidden rounded-2xl bg-panel p-6 ring-1 ring-line/70 transition-all duration-300 hover:ring-accent/45 hover:shadow-[0_0_28px_var(--accent-soft)]"
            >
              <span
                aria-hidden="true"
                dir="ltr"
                className="pointer-events-none absolute right-5 top-2 font-display text-5xl leading-none text-accent/25 transition-colors duration-300 group-hover:text-accent/70"
              >
                {String(step.order).padStart(2, "0")}
              </span>

              <div className="relative pt-12">
                <h3 className="text-xl font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">
                  {step.summary}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
