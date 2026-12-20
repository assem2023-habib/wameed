import type { Project, SiteContent } from "../content/types";
import { ProjectHero } from "../components/projects/ProjectHero";
import { ProjectShowcase } from "../components/projects/ProjectShowcase";
import { ProjectVideo } from "../components/projects/ProjectVideo";
import { Icon } from "../components/ui/Icon";
import { localizeUrl } from "../routes/locale";

const TONE: Record<string, string> = {
  accent: "text-accent",
  ink: "text-ink",
  primary: "text-tech",
};

const EYEBROW = "font-mono text-[11px] tracking-[0.3em] text-accent";
const HEADING = "mt-3 text-2xl font-black tracking-tight text-ink sm:text-3xl";

export function ProjectDetailPage({
  content,
  project,
}: {
  content: SiteContent;
  project: Project;
}) {
  const copy = content.pages.projectDetail;
  const overview = project.overview ?? project.summary;
  const benefits = project.benefits ?? [];

  return (
    <div className="relative">
      <ProjectHero content={content} project={project} />

      <section className="border-t border-line/60">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-6 py-14 lg:grid-cols-12 lg:gap-10 lg:py-16">
          <div className="lg:col-span-4">
            <span className={EYEBROW}>01 // OVERVIEW</span>
            <h2 className={HEADING}>{copy.overviewTitle}</h2>
            {project.aside ? (
              <p className="mt-4 inline-flex items-center gap-2 text-xs text-muted">
                <Icon name="speed" className="h-4 w-4 text-accent" />
                <bdi>{project.aside}</bdi>
              </p>
            ) : null}
          </div>
          <div className="flex flex-col gap-6 lg:col-span-8">
            <p data-reveal className="text-base leading-9 text-muted sm:text-lg">
              {overview}
            </p>
            {benefits.length ? (
              <div
                data-reveal
                className="relative overflow-hidden rounded-2xl border border-accent/25 bg-panel/60 p-6 lg:p-7"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -end-10 -top-10 h-36 w-36 rounded-full bg-accent/10 blur-3xl"
                />
                <div className="relative flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <Icon name="verified" className="h-4 w-4" />
                  </span>
                  <h3 className="text-lg font-black text-ink">{copy.benefitsTitle}</h3>
                </div>
                <ul className="relative mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {benefits.map((benefit, index) => (
                    <li
                      key={benefit}
                      className="rounded-xl border border-line/60 bg-panel-deep/50 p-4 text-sm leading-7 text-ink"
                    >
                      <span dir="ltr" className="mb-2 block font-mono text-[10px] text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {project.features.length > 0 ? (
        <section className="border-t border-line/60">
          <div className="mx-auto w-full max-w-7xl px-6 py-14 lg:py-16">
            <span className={EYEBROW}>02 // FEATURES</span>
            <h2 className={HEADING}>{copy.featuresTitle}</h2>

            <div
              data-reveal-group="soft"
              className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3"
            >
              {project.features.map((feature, index) => (
                <article
                  key={feature.id}
                  data-reveal
                  className="group relative overflow-hidden rounded-2xl border border-line/70 bg-panel/60 p-6 transition-colors hover:border-accent/50"
                >
                  <span className="font-mono text-xs font-bold text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-ink">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{feature.summary}</p>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-10 -end-10 h-28 w-28 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity group-hover:opacity-100"
                  />
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ProjectVideo project={project} copy={copy} />

      <ProjectShowcase project={project} copy={copy} />

      <section className="border-t border-line/60 bg-panel-soft/30">
        <div className="mx-auto w-full max-w-7xl px-6 py-14 lg:py-16">
          <span className={EYEBROW}>03 // TECHNICAL</span>
          <h2 className={HEADING}>{copy.technicalTitle}</h2>

          <div
            data-reveal-group="soft"
            className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12"
          >
            <div
              data-reveal
              className="rounded-2xl border border-line/70 bg-panel/60 p-6 lg:col-span-5"
            >
              <p className="text-xs text-muted">{project.techLabel}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology.label}
                    dir="ltr"
                    className={`rounded-lg border border-line/50 bg-panel-deep/50 px-3 py-1.5 font-mono text-[11px] leading-5 ${
                      technology.accent ? "text-accent" : "text-ink"
                    }`}
                  >
                    {technology.label}
                  </span>
                ))}
              </div>
            </div>

            <div
              data-reveal
              className="rounded-2xl border border-line/70 bg-panel/60 p-6 lg:col-span-7"
            >
              <p className="text-xs text-muted">{copy.metricsTitle}</p>
              <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.id}
                    className="rounded-xl border border-line/60 bg-panel-deep/50 p-4"
                  >
                    <dt className="text-[11px] leading-5 text-muted">{metric.label}</dt>
                    <dd
                      dir="ltr"
                      className={`mt-1 break-words font-mono text-sm font-bold leading-6 ${TONE[metric.tone]}`}
                    >
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-14 lg:py-16">
        <div
          data-reveal
          className="relative overflow-hidden rounded-2xl border border-accent/40 bg-panel p-7 lg:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -start-10 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
          />
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="text-xl font-black text-ink sm:text-2xl">{copy.nextTitle}</h2>
              <p className="mt-2 text-sm leading-7 text-muted">{copy.nextSummary}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={localizeUrl("/#contact", content.locale)}
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-ink"
              >
                {project.cta}
              </a>
              <a
                href={localizeUrl("/projects/", content.locale)}
                className="inline-flex items-center justify-center rounded-full border border-line px-5 py-3 text-sm font-bold text-ink transition-colors hover:border-accent/60 hover:text-accent"
              >
                {copy.notFoundAction}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ProjectNotFound({ content }: { content: SiteContent }) {
  const copy = content.pages.projectDetail;

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 px-6 pb-24 pt-40 text-center">
      <Icon name="alert" className="h-10 w-10 text-accent" />
      <h1 className="text-3xl font-black text-ink">{copy.notFoundTitle}</h1>
      <p className="text-base leading-8 text-muted">{copy.notFoundSummary}</p>
      <a
        href={localizeUrl("/projects/", content.locale)}
        className="mt-2 inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-ink"
      >
        {copy.notFoundAction}
      </a>
    </section>
  );
}
