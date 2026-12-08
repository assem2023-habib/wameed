import type { CSSProperties } from "react";

import type { ProcessStep, SectionCopy } from "../../content/types";
import { ProcessArt } from "../visuals/ProcessArt";
import { GlowCard, StageFrame } from "../visuals/StageFrame";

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
            <li key={step.id} className="h-full">
              <GlowCard
                data-reveal
                style={
                  {
                    "--i": index,
                    "--reveal-x":
                      index % 2 ? "min(-55vw, -420px)" : "min(55vw, 420px)",
                  } as CSSProperties
                }
              >
                <StageFrame
                  number={String(step.order).padStart(2, "0")}
                  art={<ProcessArt step={step.id} />}
                  stageClassName="w-stage--compact"
                >
                  <h3 className="text-xl font-bold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    {step.summary}
                  </p>
                </StageFrame>
              </GlowCard>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
