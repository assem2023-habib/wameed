import type { TeamPageCopy } from "../../content/types";
import { Icon } from "../ui/Icon";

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
            <article
              key={step.id}
              className="flex flex-col justify-between rounded-xl bg-panel p-5 shadow-[0_4px_20px_rgba(0,0,0,0.2)] transition-shadow hover:shadow-[0_0_20px_var(--accent-soft)]"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span
                    dir="ltr"
                    className="font-mono text-2xl font-black text-accent/40"
                  >
                    {step.number}
                  </span>
                  <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-bold text-accent">
                    {step.stage}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold leading-6 text-ink">
                    {step.title}
                  </h3>
                  <span dir="ltr" className="text-[10px] text-muted">
                    {step.latin}
                  </span>
                </div>

                <p className="text-xs leading-6 text-muted">{step.summary}</p>

                <div>
                  <span className="block text-[10px] font-bold text-accent">
                    {step.actionsLabel}
                  </span>
                  <ul className="mt-1 flex flex-col gap-1">
                    {step.actions.map((action) => (
                      <li
                        key={action}
                        className="flex items-start gap-1.5 text-[11px] leading-5 text-ink"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-1.5 rounded-full bg-panel-deep px-2.5 py-1">
                <Icon name="check" className="h-3.5 w-3.5 shrink-0 text-accent" />
                <span className="text-[10px] leading-4 text-ink">
                  {step.deliverable}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl bg-panel-soft px-5 py-4 lg:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-panel text-accent">
              <Icon name="hub" className="h-6 w-6" />
            </span>
            <div>
              <div className="text-sm font-bold text-ink">{copy.sprint.title}</div>
              <p className="text-[11px] leading-5 text-muted">
                {copy.sprint.summary}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2 font-mono text-[11px]">
            {copy.sprint.pills.map((pill, index) => (
              <span
                key={pill}
                className={`rounded-full bg-panel px-3 py-1.5 font-bold ${
                  index === 0 ? "text-accent" : "text-ink"
                }`}
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
