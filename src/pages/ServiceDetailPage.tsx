import { useEffect } from "react";

import { relatedServices } from "../content/resolveService";
import type { ServiceDetail, SiteContent } from "../content/types";
import { PageStack } from "../components/motion/PageStack";
import { Icon, type IconName } from "../components/ui/Icon";
import { localizeUrl } from "../routes/locale";
import { servicePath } from "../routes/services";

const SERVICE_ICONS: Record<string, IconName> = {
  mobile: "phone",
  web: "globe",
  dashboard: "grid",
  backend: "server",
};

const PRIMARY =
  "inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-ink shadow-[0_0_16px_var(--accent-glow)] transition-all hover:shadow-[0_0_24px_var(--accent-glow)] hover:brightness-110 active:scale-[0.98]";
const SECONDARY =
  "inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-bold text-ink transition-colors hover:border-accent/60 hover:text-accent";

/** يضبط عنوان الصفحة ووصفها مؤقتًا حتى يأتي التوليد المسبق. */
function useDocumentMeta(service: ServiceDetail) {
  useEffect(() => {
    document.title = service.meta.title;

    const description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    description?.setAttribute("content", service.meta.description);
  }, [service]);
}

export function ServiceDetailPage({
  content,
  service,
}: {
  content: SiteContent;
  service: ServiceDetail;
}) {
  const copy = content.pages.services.detail;
  const icon = SERVICE_ICONS[service.id] ?? "globe";
  const listPath = localizeUrl("/services/", content.locale);
  const contactPath = localizeUrl("/contact/", content.locale);
  const related = relatedServices(content, service.id);

  useDocumentMeta(service);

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
                id="service-detail-circuit"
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
            <rect width="100%" height="100%" fill="url(#service-detail-circuit)" />
          </svg>
        </div>

        <nav
          aria-label={copy.back}
          className="flex flex-wrap items-center gap-2 text-sm text-muted"
        >
          <a
            href={listPath}
            className="inline-flex items-center gap-2 transition-colors hover:text-accent"
          >
            <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" />
            {copy.back}
          </a>
          <span aria-hidden="true" className="text-line">
            /
          </span>
          <span aria-current="page" className="text-ink">
            {service.title}
          </span>
        </nav>

        <div className="mt-8 grid grid-cols-1 gap-8 border-b border-line/60 pb-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7" data-reveal-group>
            <div data-reveal className="flex flex-wrap items-center gap-3">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-line bg-panel-deep text-accent">
                <Icon name={icon} className="h-7 w-7" />
              </span>
              <span dir="ltr" className="font-mono text-[11px] text-accent">
                {service.module}
              </span>
              <span
                dir="ltr"
                className="rounded bg-panel-deep px-2.5 py-1 font-mono text-[10px] text-muted ring-1 ring-line/60"
              >
                {service.tag}
              </span>
            </div>

            <h1
              data-reveal
              className="mt-5 text-3xl font-black leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              {service.title}
            </h1>
            <p
              data-reveal
              className="mt-4 text-base leading-8 text-muted lg:text-lg lg:leading-9"
            >
              {service.summary}
            </p>
            {service.longDescription !== service.summary ? (
              <p data-reveal className="mt-3 text-sm leading-8 text-muted">
                {service.longDescription}
              </p>
            ) : null}

            <div data-reveal className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`${contactPath}?service=${encodeURIComponent(service.id)}`}
                className={PRIMARY}
              >
                {copy.ctaPrimary}
                <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" />
              </a>
              <a href={listPath} className={SECONDARY}>
                {copy.ctaSecondary}
              </a>
            </div>
          </div>

          <aside
            data-reveal
            className="rounded-2xl border border-line bg-panel/70 p-6 lg:col-span-5"
          >
            <h2 className="flex items-center gap-2 text-sm font-bold text-ink">
              <Icon name="check" className="h-4 w-4 text-accent" />
              {copy.scopeTitle}
            </h2>
            <p className="mt-1 text-xs leading-6 text-muted">{copy.scopeNote}</p>
            <ul className="mt-4 flex flex-col gap-3">
              {service.deliverables.map((deliverable) => (
                <li
                  key={deliverable}
                  className="flex items-start gap-2 border-t border-line/60 pt-3 text-sm leading-7 text-muted first:border-0 first:pt-0"
                >
                  <Icon
                    name="check"
                    className="mt-1.5 h-4 w-4 shrink-0 text-accent"
                  />
                  {deliverable}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-12 lg:py-16">
        <div className="flex flex-col gap-2" data-reveal-group>
          <h2
            data-reveal
            className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            {copy.technologiesTitle}
          </h2>
          <p data-reveal className="text-sm leading-7 text-muted">
            {copy.technologiesNote}
          </p>
        </div>
        <div data-reveal-group="soft" className="mt-5 flex flex-wrap gap-2">
          {service.technologies.map((technology) => (
            <span
              key={technology}
              dir="ltr"
              className="rounded-full border border-line bg-panel-deep px-3 py-1 font-mono text-xs leading-6 text-ink"
            >
              {technology}
            </span>
          ))}
        </div>
      </section>

      {related.length > 0 ? (
        <section className="border-t border-line/60">
          <div className="mx-auto w-full max-w-7xl px-6 py-12 lg:py-16">
            <div className="flex flex-col gap-2" data-reveal-group>
              <h2
                data-reveal
                className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
              >
                {copy.relatedTitle}
              </h2>
              <p data-reveal className="text-sm leading-7 text-muted">
                {copy.relatedSummary}
              </p>
            </div>

            <div
              data-reveal-group="soft"
              className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3"
            >
              {related.map((item) => (
                <a
                  key={item.id}
                  data-reveal
                  href={servicePath(item.id, content.locale)}
                  className="group flex flex-col rounded-xl border border-line bg-panel/60 p-5 transition-colors hover:border-accent/60"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-panel-deep text-accent">
                      <Icon
                        name={SERVICE_ICONS[item.id] ?? "globe"}
                        className="h-5 w-5"
                      />
                    </span>
                    <span dir="ltr" className="font-mono text-[10px] text-muted">
                      {item.module}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-ink transition-colors group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-6 text-muted">
                    {item.summary}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="mx-auto w-full max-w-7xl px-6 py-12 lg:py-16">
        <div
          data-reveal
          className="relative overflow-hidden rounded-2xl border border-accent/50 bg-panel p-7 shadow-[0_0_32px_var(--accent-soft)] sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 -start-12 h-64 w-64 text-accent opacity-10"
          >
            <Icon name="bolt" className="h-full w-full" />
          </div>

          <div className="relative z-10 flex flex-col items-center justify-between gap-7 md:flex-row">
            <div className="max-w-2xl space-y-3 text-center md:text-start">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/20 px-2.5 py-1 text-[11px] font-bold text-accent">
                <Icon name="bolt" className="h-3.5 w-3.5" />
                {copy.ctaBadge}
              </span>
              <h2 className="text-2xl font-black leading-tight tracking-tight text-ink sm:text-3xl">
                {copy.ctaTitle}
              </h2>
              <p className="text-sm leading-7 text-muted">{copy.ctaSummary}</p>
            </div>

            <a
              href={`${contactPath}?service=${encodeURIComponent(service.id)}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-ink shadow-[0_0_20px_var(--accent-glow)] transition-all hover:shadow-[0_0_28px_var(--accent-glow)] hover:brightness-110 active:scale-[0.98] sm:w-auto"
            >
              <Icon name="send" className="h-4 w-4" />
              {copy.ctaPrimary}
            </a>
          </div>
        </div>
      </section>
    </PageStack>
  );
}

export function ServiceNotFound({ content }: { content: SiteContent }) {
  const copy = content.pages.services.detail;
  const listPath = content.locale === "en" ? "/en/services/" : "/services/";

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 px-6 pb-24 pt-40 text-center">
      <Icon name="alert" className="h-10 w-10 text-accent" />
      <h1 className="text-3xl font-black text-ink">{copy.notFoundTitle}</h1>
      <p className="text-base leading-8 text-muted">{copy.notFoundSummary}</p>
      <a href={listPath} className={PRIMARY}>
        {copy.notFoundAction}
      </a>
    </section>
  );
}
