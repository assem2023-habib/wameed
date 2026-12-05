import type { ProcessStage, ProcessVisual as Visual } from "../../content/types";
import { Icon, type IconName } from "../ui/Icon";

const STAGE_ICONS: Record<string, IconName> = {
  discover: "server",
  design: "palette",
  build: "code",
  launch: "rocket",
};

function StageVisual({ visual }: { visual: Visual }) {
  if (visual.kind === "diagram") {
    return (
      <div className="flex h-56 w-full flex-col justify-between rounded-2xl bg-panel-deep p-4">
        <div className="flex items-center justify-between font-mono text-[10px] text-muted">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-accent" />
            {visual.topLeft}
          </span>
          <span>{visual.topRight}</span>
        </div>
        <svg
          viewBox="0 0 240 80"
          fill="none"
          aria-hidden="true"
          className="max-h-24 w-full text-accent"
        >
          <g stroke="currentColor" strokeWidth="1.5">
            <rect x="10" y="22" width="60" height="36" rx="18" />
            <rect x="90" y="22" width="60" height="36" rx="18" />
            <rect x="170" y="22" width="60" height="36" rx="18" />
            <path d="M70 40h20m60 0h20" strokeDasharray="4 2" />
          </g>
          <circle cx="80" cy="40" r="2.5" fill="currentColor" />
          <circle cx="160" cy="40" r="2.5" fill="currentColor" />
        </svg>
        <div className="flex items-center justify-between font-mono text-[10px] text-muted">
          <span>{visual.footerLeft}</span>
          <span className="font-bold text-accent">{visual.footerRight}</span>
        </div>
      </div>
    );
  }

  if (visual.kind === "figma") {
    return (
      <div className="flex h-56 w-full flex-col justify-between rounded-2xl bg-panel-deep p-4">
        <div className="flex items-center justify-between text-[10px]">
          <span className="rounded-full bg-accent/20 px-2 py-0.5 font-bold text-accent">
            {visual.topLeft}
          </span>
          <span className="text-muted">{visual.topRight}</span>
        </div>
        <div className="flex flex-col gap-2">
          <span className="h-2 w-3/4 rounded-full bg-accent" />
          <span className="h-2 w-1/2 rounded-full bg-muted/40" />
        </div>
        <span className="flex items-center gap-1 text-[10px] text-accent">
          <Icon name="hub" className="h-3.5 w-3.5" />
          {visual.footerRight}
        </span>
      </div>
    );
  }

  if (visual.kind === "terminal") {
    return (
      <div className="flex h-56 w-full flex-col justify-between rounded-2xl bg-panel-deep p-4 font-mono text-[10px]">
        <div className="flex items-center justify-between pb-2 text-muted">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-accent" />
            {visual.topLeft}
          </span>
          <span className="text-accent">{visual.topRight}</span>
        </div>
        <div className="flex flex-col gap-1 overflow-hidden text-muted">
          {visual.lines?.map((line, index) => (
            <span
              key={line}
              dir="ltr"
              className={
                index === 1
                  ? "text-accent"
                  : index === 0 || index === 3
                    ? "font-bold text-ink"
                    : ""
              }
            >
              {line}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-2 text-accent">
          <span>{visual.footerLeft}</span>
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-56 w-full flex-col items-center justify-between rounded-2xl bg-panel-deep p-4 text-center">
      <div className="flex w-full items-center justify-between font-mono text-[10px] text-muted">
        <span>{visual.topLeft}</span>
        <span className="font-bold text-accent">{visual.topRight}</span>
      </div>
      <div className="relative flex h-24 w-24 items-center justify-center">
        <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle
            cx="18"
            cy="18"
            r="15.9155"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            className="text-line"
          />
          <circle
            cx="18"
            cy="18"
            r="15.9155"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeDasharray="100 100"
            className="text-accent"
          />
        </svg>
        <span dir="ltr" className="absolute font-mono text-sm font-bold text-ink">
          {visual.center}
        </span>
      </div>
      <span className="font-mono text-[10px] text-muted">{visual.footerLeft}</span>
    </div>
  );
}

export function StepTimeline({ stages }: { stages: ProcessStage[] }) {
  return (
    <div data-reveal-group="soft" className="flex flex-col gap-6">
      {stages.map((stage) => (
        <article
          key={stage.id}
          data-reveal
          id={stage.id}
          className="scroll-mt-28 rounded-3xl bg-panel p-6 shadow-xl transition-shadow duration-300 hover:shadow-[0_0_30px_var(--accent-soft)] lg:p-9"
        >
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-4">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  dir="ltr"
                  className="rounded-full bg-accent px-4 py-1.5 font-mono text-xs font-black tracking-widest text-accent-ink shadow-[0_0_14px_var(--accent-glow)]"
                >
                  {stage.step}
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[11px] tracking-wide text-accent">
                  <Icon name="clock" className="h-4 w-4" />
                  {stage.duration}
                </span>
              </div>

              <div>
                <h3 className="mb-1.5 text-xl font-bold leading-7 text-ink">
                  {stage.title}
                </h3>
                <p dir="ltr" className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  {stage.latin}
                </p>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-panel-deep p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-panel text-accent">
                  <Icon name={STAGE_ICONS[stage.id] ?? "code"} className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold text-ink">{stage.badgeTitle}</p>
                  <p className="text-[11px] text-muted">{stage.badgeNote}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <h4 className="flex items-center gap-2 text-sm font-bold text-ink">
                <span className="h-2 w-2 rounded-full bg-accent" />
                {stage.whatTitle}
              </h4>
              <p className="text-sm leading-7 text-muted">{stage.what}</p>

              <div className="pt-1">
                <p className="mb-2 text-[10px] font-bold text-accent">
                  {stage.deliverablesLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {stage.deliverables.map((deliverable) => (
                    <span
                      key={deliverable}
                      className="flex items-center gap-1.5 rounded-full bg-panel-soft px-3 py-1.5 text-[11px] text-ink"
                    >
                      <Icon name="check" className="h-3.5 w-3.5 shrink-0 text-accent" />
                      {deliverable}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <StageVisual visual={stage.visual} />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
