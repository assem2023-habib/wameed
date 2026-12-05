import type { SiteContent } from "../content/types";
import { PageStack } from "../components/motion/PageStack";
import { EngagementOptions } from "../components/services/EngagementOptions";
import { QualitySection } from "../components/services/QualitySection";
import { ServiceCard } from "../components/services/ServiceCard";
import { Icon } from "../components/ui/Icon";
import { localizeUrl } from "../routes/locale";
import { servicePath } from "../routes/services";

export function ServicesPage({ content }: { content: SiteContent }) {
  const copy = content.pages.services;
  const whatsapp =
    content.site.channelLinks?.whatsapp ?? localizeUrl("/#contact", content.locale);

  return (
    <PageStack>
      <section className="relative mx-auto w-full max-w-7xl px-6 pt-28 lg:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 text-maze opacity-20"
        >
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="services-circuit"
                width="60"
                height="60"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M60 0H0V60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <circle cx="0" cy="0" r="2.5" fill="currentColor" opacity="0.6" />
                <path
                  d="M30 0V30H60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.8"
                  opacity="0.4"
                />
                <circle cx="30" cy="30" r="1.5" fill="currentColor" opacity="0.4" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#services-circuit)" />
          </svg>
        </div>

        <div className="flex flex-col gap-8 border-b border-line/60 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl" data-reveal-group>
            <span
              data-reveal
              className="inline-flex items-center gap-2 rounded border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] tracking-wide text-accent"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
              <bdi>{copy.eyebrow}</bdi>
            </span>
            <h1
              data-reveal
              className="mt-5 text-3xl font-black leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              {copy.title}
            </h1>
            <p
              data-reveal
              className="mt-4 text-base leading-8 text-muted lg:text-lg lg:leading-9"
            >
              {copy.summary}
            </p>
          </div>

          <dl
            data-reveal
            className="grid w-full shrink-0 grid-cols-3 gap-1 rounded-xl border border-line/80 bg-panel/70 p-2 text-center lg:w-[23rem]"
          >
            {copy.sla.map((metric, index) => (
              <div
                key={metric.id}
                className={`px-2 py-3 ${index > 0 ? "border-s border-line" : ""}`}
              >
                <dd
                  dir="ltr"
                  className={`font-mono text-base font-bold leading-6 sm:text-lg ${
                    metric.tone === "accent" ? "text-accent" : "text-ink"
                  }`}
                >
                  {metric.value}
                </dd>
                <dt className="mt-1 text-[11px] leading-5 text-muted">
                  {metric.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-12 lg:py-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div data-reveal-group>
            <p
              data-reveal
              className="font-mono text-[11px] uppercase tracking-widest text-accent"
            >
              <bdi>{copy.cards.eyebrow}</bdi>
            </p>
            <h2
              data-reveal
              className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              {copy.cards.title}
            </h2>
          </div>
          <p data-reveal className="flex items-center gap-2 text-xs text-muted">
            <Icon name="verified" className="h-4 w-4 text-accent" />
            <span>{copy.cards.note}</span>
          </p>
        </div>

        <div
          data-reveal-group="soft"
          className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          {copy.serviceCards.map((card) => (
            <ServiceCard
              key={card.serviceId}
              card={card}
              href={servicePath(card.serviceId, content.locale)}
              deliverablesLabel={copy.cards.deliverables}
              technologiesLabel={copy.cards.technologies}
              detailsLabel={copy.detail.detailsLink}
            />
          ))}
        </div>
      </section>

      <EngagementOptions copy={copy.engagements} tiers={copy.tiers} locale={content.locale} />

      <QualitySection copy={copy.quality} items={copy.qualityItems} />

      <section
        id="contact"
        className="mx-auto w-full max-w-7xl scroll-mt-24 px-6 py-16 lg:py-20"
      >
        <div
          data-reveal-group
          className="relative overflow-hidden rounded-2xl border border-accent/50 bg-panel p-7 shadow-[0_0_32px_var(--accent-soft)] sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 -start-12 h-64 w-64 text-accent opacity-10"
          >
            <Icon name="bolt" className="h-full w-full" />
          </div>

          <div className="relative z-10 flex flex-col items-center justify-between gap-7 md:flex-row">
            <div className="max-w-2xl space-y-3 text-center md:text-start" data-reveal-group>
              <span
                data-reveal
                className="inline-flex items-center gap-1.5 rounded-full bg-accent/20 px-2.5 py-1 text-[11px] font-bold text-accent"
              >
                <Icon name="bolt" className="h-3.5 w-3.5" />
                {copy.cta.badge}
              </span>
              <h2
                data-reveal
                className="text-2xl font-black leading-tight tracking-tight text-ink sm:text-3xl"
              >
                {copy.cta.title}
              </h2>
              <p data-reveal className="text-sm leading-7 text-muted">
                {copy.cta.summary}
              </p>
            </div>

            <div className="flex w-full flex-col items-center gap-3 sm:flex-row md:w-auto">
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-ink shadow-[0_0_20px_var(--accent-glow)] transition-all hover:shadow-[0_0_28px_var(--accent-glow)] hover:brightness-110 active:scale-[0.98] sm:w-auto"
              >
                <Icon name="chat" className="h-5 w-5" />
                {copy.cta.primary}
              </a>
              <a
                href={localizeUrl("/#contact", content.locale)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-line bg-panel-deep px-5 py-3 text-sm font-bold text-ink transition-colors hover:border-accent/70 hover:text-accent sm:w-auto"
              >
                <Icon name="mail" className="h-4 w-4" />
                {copy.cta.secondary}
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageStack>
  );
}
