import type { TeamPageCopy } from "../../content/types";
import { Icon } from "../ui/Icon";
import { ProcessArt } from "../visuals/ProcessArt";
import { GlowCard, StageFrame } from "../visuals/StageFrame";

export function ProcessSummary({
  copy,
}: {
  copy: TeamPageCopy["process"];
}) {
  return (
    <section data-reveal className="border-t border-line/60 bg-panel-deep/60">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 lg:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-1 flex items-center gap-2 font-mono text-[11px] font-bold text-accent">
              <Icon name="hub" className="h-3.5 w-3.5" />
              <bdi>{copy.eyebrow}</bdi>
            </p>
            <h2 className="text-2xl font-black tracking-tight text-ink sm:text-3xl">
              {copy.title}{" "}
              <span className="text-accent">{copy.accent}</span>
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 self-start rounded-full bg-panel px-3 py-1.5 text-[11px] text-ink md:self-auto">
            <span className="h-2 w-2 rounded-full bg-accent" />
            {copy.note}
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {copy.steps.map((step) => (
            <GlowCard key={step.id}>
              <StageFrame
                tag={`PHASE ${step.number}`}
                art={<ProcessArt step={step.id} />}
                stageClassName="w-stage--compact"
              >
                <span className="self-start rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-bold text-accent">
                  {step.stage}
                </span>
                <h3 className="mt-2 text-base font-bold leading-6 text-ink">
                  {step.title}
                </h3>
                <span dir="ltr" className="mt-0.5 text-[9.5px] text-muted">
                  {step.latin}
                </span>
                <p className="mt-2 text-xs leading-6 text-muted">
                  {step.summary}
                </p>

                <div className="mt-3">
                  <span className="block text-[10px] font-bold text-accent">
                    {step.actionsLabel}
                  </span>
                  <ul className="w-check mt-1.5">
                    {step.actions.map((action) => (
                      <li key={action}>{action}</li>
                    ))}
                  </ul>
                </div>

                <div className="w-foot mt-4">
                  <span className="flex items-center gap-1.5 leading-5">
                    <Icon name="check" className="h-3.5 w-3.5 shrink-0" />
                    {step.deliverable}
                  </span>
                </div>
              </StageFrame>
            </GlowCard>
          ))}
        </div>

        <div className="w-sbar">
          <div className="w-sbar__text">
            <span className="w-sbar__icon">
              <Icon name="hub" className="h-6 w-6" />
            </span>
            <div>
              <div className="text-sm font-bold text-ink">
                {copy.sprint.title}
              </div>
              <p className="text-[11px] leading-5 text-muted">
                {copy.sprint.summary}
              </p>
            </div>
          </div>

          <div className="w-kps">
            {copy.sprint.pills.map((pill, index) => {
              const [value, ...label] = pill.split(" ");
              return (
                <span
                  key={pill}
                  className={`w-kp ${index === 0 ? "text-accent" : "text-ink"}`}
                >
                  <b>{value}</b>
                  {label.join(" ")}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
