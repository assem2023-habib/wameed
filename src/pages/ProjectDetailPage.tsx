import type { Project, SiteContent } from "../content/types";
import { PageStack } from "../components/motion/PageStack";
import { ProjectPreview } from "../components/projects/ProjectPreview";
import { ProjectShowcase } from "../components/projects/ProjectShowcase";
import { Icon } from "../components/ui/Icon";
import { localizeUrl } from "../routes/locale";

const TONE: Record<string, string> = {
  accent: "text-accent",
  ink: "text-ink",
  primary: "text-tech",
};

export function ProjectDetailPage({
  content,
  project,
}: {
  content: SiteContent;
  project: Project;
}) {
  const copy = content.pages.projectDetail;

  return (
    <PageStack>
      <section className="mx-auto w-full max-w-7xl px-6 pt-28 lg:pt-36">
        <a
          data-reveal
          href={localizeUrl("/projects/", content.locale)}
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" />
          {copy.back}
        </a>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-4 lg:col-span-7" data-reveal-group>
            <div data-reveal className="flex flex-wrap items-center justify-between gap-3">
              <span
                dir="ltr"
                className="rounded bg-panel px-2.5 py-1 font-mono text-[10px] tracking-wider text-accent"
              >
                {project.badge}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                <span dir="ltr" className="font-mono text-[10px] text-muted">
                  {project.meta}
                </span>
              </span>
            </div>

            <h1
              data-reveal
              className="text-3xl font-black leading-tight tracking-tight text-ink sm:text-4xl"
            >
              {project.title}
            </h1>
            <p data-reveal className="text-base leading-8 text-muted">
              {project.summary}
            </p>

            <div data-reveal className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={localizeUrl("/#contact", content.locale)}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink shadow-[0_0_16px_var(--accent-glow)] transition-all hover:shadow-[0_0_24px_var(--accent-glow)] hover:brightness-110 active:scale-[0.98]"
              >
                {project.cta}
                <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" />
              </a>
              <a
                href={localizeUrl("/projects/", content.locale)}
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm text-ink transition-colors hover:border-accent/60 hover:text-accent"
              >
                {copy.reviewLink}
              </a>
            </div>
          </div>

          <div
            data-reveal
            className="flex flex-col gap-3 rounded-xl bg-panel-deep p-4 lg:col-span-5"
          >
            <ProjectPreview preview={project.preview} cover={project.cover} />
          </div>
        </div>
      </section>

      {project.features.length > 0 ? (
        <section className="border-t border-line/60">
          <div className="mx-auto w-full max-w-7xl px-6 py-14 lg:py-16">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {copy.featuresTitle}
            </h2>

            <div
              data-reveal-group="soft"
              className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3"
            >
              {project.features.map((feature, index) => (
                <article
                  key={feature.id}
                  data-reveal
                  className="rounded-xl border border-line bg-panel/70 p-6 transition-colors hover:border-accent/50"
                >
                  <span
                    dir="ltr"
                    className="font-mono text-[10px] tracking-widest text-accent"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    {feature.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ProjectShowcase project={project} copy={copy} />

      <section className="border-t border-line/60 bg-panel-soft/40">
        <div className="mx-auto w-full max-w-7xl px-6 py-14 lg:py-16">
          <h2
            data-reveal
            className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            {copy.technicalTitle}
          </h2>

          <div
            data-reveal-group="soft"
            className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <p className="text-[11px] text-muted">{project.techLabel}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology.label}
                    dir="ltr"
                    className={`rounded bg-panel px-2.5 py-1 font-mono text-[11px] leading-5 ${
                      technology.accent ? "text-accent" : "text-ink"
                    }`}
                  >
                    {technology.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[11px] text-muted">{copy.metricsTitle}</p>
              <dl className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div key={metric.id} className="rounded bg-panel p-3">
                    <dt className="text-[11px] leading-5 text-muted">
                      {metric.label}
                    </dt>
                    <dd
                      dir="ltr"
                      className={`font-mono text-sm font-bold leading-6 ${TONE[metric.tone]}`}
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
              <h2 className="text-xl font-black text-ink sm:text-2xl">
                {copy.nextTitle}
              </h2>
              <p className="mt-2 text-sm leading-7 text-muted">
                {copy.nextSummary}
              </p>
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
    </PageStack>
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
