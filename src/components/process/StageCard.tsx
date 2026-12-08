import type { ProcessStage } from "../../content/types";
import { Icon } from "../ui/Icon";
import { GlowCard, StageFrame } from "../visuals/StageFrame";
import { WorkflowArt } from "../visuals/WorkflowArt";

export function StageCard({ stage }: { stage: ProcessStage }) {
  const number = stage.step.replace(/\D/g, "") || stage.step;

  return (
    <GlowCard id={stage.id} data-reveal className="scroll-mt-28">
      <StageFrame
        tag={stage.step}
        number={number}
        art={<WorkflowArt visual={stage.visual} />}
        stageClassName="w-stage--workflow"
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="text-lg font-bold leading-7 text-ink">{stage.title}</h3>
          <span className="flex items-center gap-1 font-mono text-[10px] text-accent">
            <Icon name="clock" className="h-3.5 w-3.5" />
            {stage.duration}
          </span>
        </div>

        <span
          dir="ltr"
          className="mt-1 block font-mono text-[9.5px] uppercase tracking-widest text-muted"
        >
          {stage.latin}
        </span>

        <p className="mt-3 text-[10px] font-bold text-accent">
          {stage.whatTitle}
        </p>
        <p className="mt-1 text-[12.5px] leading-6 text-muted">{stage.what}</p>

        <div className="mt-4">
          <p className="text-[10px] font-bold text-accent">
            {stage.deliverablesLabel}
          </p>
          <ul className="w-check mt-2">
            {stage.deliverables.map((deliverable) => (
              <li key={deliverable}>{deliverable}</li>
            ))}
          </ul>
        </div>

        <div className="w-out mt-4">
          <span className="leading-5">
            <b className="text-ink">{stage.badgeTitle}</b>
            <span className="mt-0.5 block text-[10.5px] text-muted">
              {stage.badgeNote}
            </span>
          </span>
          <Icon name="check" className="h-4 w-4 shrink-0 text-accent" />
        </div>
      </StageFrame>
    </GlowCard>
  );
}
