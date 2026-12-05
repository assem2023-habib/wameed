import type { SiteContent } from "../content/types";
import { BriefConsole } from "../components/contact/BriefConsole";
import { BriefForm } from "../components/contact/BriefForm";
import { useBriefForm } from "../components/contact/useBriefForm";
import { Icon, type IconName } from "../components/ui/Icon";

function requestedService(content: SiteContent): string | undefined {
  if (typeof window === "undefined") return undefined;

  const requested = new URLSearchParams(window.location.search).get("service");
  if (!requested) return undefined;

  return content.pages.contact.systems.options.find(
    (option) => option.id === requested || option.serviceId === requested,
  )?.id;
}

export function ContactPage({ content }: { content: SiteContent }) {
  const copy = content.pages.contact;
  const systems = copy.systems.options.filter((system) =>
    content.services.some((service) => service.id === system.serviceId),
  );

  const form = useBriefForm({
    copy,
    locale: content.locale,
    systems,
    initialServiceId: requestedService(content) ?? systems[0]?.id,
  });

  return (
    <section className="relative w-full overflow-hidden px-6 pb-20 pt-28 lg:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 end-10 -z-10 h-96 w-96 rounded-full bg-accent/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 start-1/4 -z-10 h-[30rem] w-[30rem] rounded-full bg-panel-deep/80 blur-[120px]"
      />

      <div className="mx-auto mb-10 w-full max-w-7xl">
        <div
          data-reveal
          className="flex flex-wrap items-center justify-between gap-3 border-b border-line/60 pb-4"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-panel-soft text-accent shadow-[0_0_12px_var(--accent-soft)]">
              <Icon name="bolt" className="h-4 w-4" />
            </span>
            <bdi className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              {copy.protocol}
            </bdi>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="text-[11px] text-muted">{copy.status}</span>
            <bdi
              dir="ltr"
              className="rounded bg-panel-soft px-2 py-0.5 font-mono text-[10px] font-bold text-accent"
            >
              {copy.build}
            </bdi>
          </div>
        </div>

        <div className="mt-7 max-w-3xl" data-reveal-group>
          <p data-reveal className="mb-2 text-sm text-accent">
            {copy.eyebrow}
          </p>
          <h1
            data-reveal
            className="text-3xl font-black leading-tight tracking-tight text-ink sm:text-4xl"
          >
            {copy.title}
          </h1>
          <p data-reveal className="mt-3 text-sm leading-7 text-muted sm:text-base">
            {copy.summary}
          </p>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8" data-reveal>
          <BriefForm
            copy={copy}
            systems={systems}
            values={form.values}
            errors={form.errors}
            status={form.status}
            failure={form.failure}
            update={form.update}
            toggleSystem={form.toggleSystem}
            toggleInterest={form.toggleInterest}
            selectBudget={form.selectBudget}
            selectTimeline={form.selectTimeline}
            onSubmit={form.onSubmit}
          />
        </div>

        <aside
          data-reveal
          className="flex flex-col gap-4 lg:sticky lg:top-24 lg:col-span-4"
        >
          <BriefConsole
            copy={copy.summaryPanel}
            lines={form.briefLines()}
            copyStatus={form.copyStatus}
            onCopy={form.copyBrief}
            channelLinks={content.site.channelLinks}
          />

          <div className="rounded-xl bg-panel/80 p-4 ring-1 ring-line/70 backdrop-blur-sm">
            <div className="flex items-center gap-2.5 border-b border-line/60 pb-2.5">
              <Icon name="verified" className="h-5 w-5 text-accent" />
              <h2 className="text-sm font-bold text-ink">{copy.assurances.title}</h2>
            </div>

            <ul className="mt-3 space-y-3">
              {copy.assurances.items.map((item) => (
                <li key={item.id} className="flex items-start gap-2.5">
                  <Icon
                    name={item.icon as IconName}
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  />
                  <div>
                    <p className="text-xs font-bold text-ink">{item.title}</p>
                    <p className="mt-0.5 text-[11px] leading-5 text-muted">
                      {item.summary}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center justify-between rounded-lg bg-panel-deep p-3 ring-1 ring-line/60">
              <span className="flex items-center gap-2 text-[11px] text-muted">
                <Icon name="clock" className="h-4 w-4 text-accent" />
                {copy.assurances.reviewLabel}
              </span>
              <span className="font-mono text-[11px] font-bold text-accent">
                {copy.assurances.reviewValue}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
