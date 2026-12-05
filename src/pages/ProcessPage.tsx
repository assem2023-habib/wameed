import type { SiteContent } from "../content/types";
import { PageStack } from "../components/motion/PageStack";
import { ProcessComparison } from "../components/process/ProcessComparison";
import { StepTimeline } from "../components/process/StepTimeline";
import { Icon, type IconName } from "../components/ui/Icon";
import { localizeUrl } from "../routes/locale";

const METRIC_ICONS: Record<string, IconName> = {
  cycle: "clock",
  staging: "verified",
  ip: "shield",
  warranty: "headset",
};

const CHANNEL_ICONS: Record<string, IconName> = {
  chat: "chat",
  grid: "grid",
  terminal: "terminal",
};

export function ProcessPage({ content }: { content: SiteContent }) {
  const copy = content.pages.process;

  return (
    <PageStack>
      <section className="relative mx-auto w-full max-w-7xl px-6 pt-28 lg:pt-36">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center" data-reveal-group>
          <span
            data-reveal
            className="inline-flex items-center gap-2.5 rounded-full bg-panel px-5 py-2 shadow-[0_0_20px_var(--accent-soft)]"
          >
            <span className="h-2 w-2 animate-ping rounded-full bg-accent" />
            <bdi className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
              {copy.eyebrow}
            </bdi>
          </span>

          <h1
            data-reveal
            className="text-3xl font-black leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl"
          >
            {copy.titleLead}{" "}
            <span className="text-accent drop-shadow-[0_0_18px_var(--accent-glow)]">
              {copy.titleAccent}
            </span>{" "}
            {copy.titleTail}
          </h1>
          <p data-reveal className="max-w-3xl text-base leading-8 text-muted">
            {copy.summary}
          </p>

          <dl
            data-reveal-group="soft"
            className="mt-2 grid w-full grid-cols-1 gap-3 rounded-3xl bg-panel p-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {copy.metrics.map((metric) => (
              <div
                key={metric.id}
                data-reveal
                className="flex items-center gap-3 rounded-full bg-panel-deep px-4 py-3 text-start transition-colors hover:bg-panel-soft"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Icon name={METRIC_ICONS[metric.icon] ?? "verified"} className="h-5 w-5" />
                </span>
                <div>
                  <dd className="font-mono text-[11px] font-bold text-accent">
                    {metric.value}
                  </dd>
                  <dt className="text-[11px] leading-5 text-muted">{metric.label}</dt>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-14 lg:py-16">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div data-reveal-group>
            <span
              data-reveal
              className="mb-3 inline-flex items-center gap-2 rounded-full bg-panel-soft px-4 py-1.5 font-mono text-[10px] text-accent"
            >
              <Icon name="hub" className="h-3.5 w-3.5" />
              <bdi>{copy.stages.eyebrow}</bdi>
            </span>
            <h2 data-reveal className="text-2xl font-black tracking-tight text-ink sm:text-3xl">
              {copy.stages.title}
            </h2>
          </div>
          <p data-reveal className="max-w-md text-sm leading-7 text-muted">
            {copy.stages.note}
          </p>
        </div>

        <div className="mt-8">
          <StepTimeline stages={copy.stages.steps} />
        </div>
      </section>

      <section className="border-t border-line/60">
        <div className="mx-auto w-full max-w-7xl px-6 py-14 lg:py-16">
          <div className="mx-auto max-w-2xl space-y-2 text-center" data-reveal-group>
            <span
              data-reveal
              className="inline-flex items-center gap-2 rounded-full bg-panel-soft px-4 py-1.5 font-mono text-[10px] text-accent"
            >
              <Icon name="hub" className="h-3.5 w-3.5" />
              <bdi>{copy.channels.eyebrow}</bdi>
            </span>
            <h2 data-reveal className="text-2xl font-black tracking-tight text-ink sm:text-3xl">
              {copy.channels.title}
            </h2>
            <p data-reveal className="text-sm leading-7 text-muted">
              {copy.channels.summary}
            </p>
          </div>

          <div
            data-reveal-group="soft"
            className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3"
          >
            {copy.channels.items.map((channel) => (
              <article
                key={channel.id}
                data-reveal
                className="flex flex-col justify-between gap-5 rounded-3xl bg-panel p-6 transition-shadow hover:shadow-[0_0_24px_var(--accent-soft)]"
              >
                <div className="flex flex-col gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <Icon name={CHANNEL_ICONS[channel.icon] ?? "chat"} className="h-6 w-6" />
                  </span>
                  <h3 className="text-base font-bold text-ink">{channel.title}</h3>
                  <p className="text-xs leading-6 text-muted">{channel.summary}</p>
                </div>
                <div className="flex items-center justify-between border-t border-line/50 pt-3 text-[10px] text-accent">
                  <span>{channel.footer}</span>
                  <Icon name={channel.footerIcon as IconName} className="h-4 w-4" />
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8">
            <ProcessComparison copy={copy.comparison} />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-6 py-14 pb-24">
        <div
          data-reveal
          className="relative overflow-hidden rounded-3xl bg-panel p-8 text-center shadow-[0_0_40px_var(--accent-soft)] lg:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -start-16 h-64 w-64 rounded-full bg-accent/15 blur-3xl"
          />
          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-panel-deep px-4 py-1.5 text-[10px] text-accent">
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
              {copy.cta.pill}
            </span>
            <h2 className="text-2xl font-black leading-snug tracking-tight text-ink sm:text-3xl">
              {copy.cta.titleLead}
              <span className="mt-1 block text-accent drop-shadow-[0_0_12px_var(--accent-glow)]">
                {copy.cta.titleAccent}
              </span>
            </h2>
            <p className="max-w-xl text-sm leading-7 text-muted">{copy.cta.summary}</p>

            <a
              href={localizeUrl("/#contact", content.locale)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-bold text-accent-ink shadow-[0_0_24px_var(--accent-glow)] transition-all hover:brightness-110 active:scale-[0.98]"
            >
              {copy.cta.primary}
              <Icon name="rocket" className="h-5 w-5" />
            </a>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2 font-mono text-[10px] text-muted">
              {copy.cta.notes.map((note, index) => (
                <span key={note} className="flex items-center gap-1.5">
                  {index === 0 ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  ) : null}
                  {note}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageStack>
  );
}
