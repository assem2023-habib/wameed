import type { Project, SiteContent } from "../../content/types";
import { localizeUrl } from "../../routes/locale";
import { Icon } from "../ui/Icon";
import { ProjectPreview } from "./ProjectPreview";

const TONE: Record<string, string> = {
  accent: "text-accent",
  ink: "text-ink",
  primary: "text-tech",
};

/** مقدمة صفحة تفاصيل المشروع: العنوان، الملخص، الغلاف، وشريط المؤشرات. */
export function ProjectHero({
  content,
  project,
}: {
  content: SiteContent;
  project: Project;
}) {
  const copy = content.pages.projectDetail;

  return (
    <section className="relative overflow-hidden pt-28 lg:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 end-0 h-80 w-80 rounded-full bg-accent/10 blur-[120px]"
      />
      <div className="relative mx-auto w-full max-w-7xl px-6">
        <a
          data-reveal
          href={localizeUrl("/projects/", content.locale)}
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" />
          {copy.back}
        </a>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col gap-5 lg:col-span-6" data-reveal-group>
            <div data-reveal className="flex flex-wrap items-center gap-3">
              <span
                dir="ltr"
                className="rounded-md border border-accent/25 bg-accent/10 px-2.5 py-1 font-mono text-[10px] tracking-wider text-accent"
              >
                {project.badge}
              </span>
              <span dir="ltr" className="font-mono text-[10px] text-muted">
                {project.meta}
              </span>
            </div>

            <h1
              data-reveal
              className="text-3xl font-black leading-[1.2] tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              {project.title}
            </h1>
            <p data-reveal className="text-base leading-8 text-muted sm:text-lg">
              {project.summary}
            </p>

            <div data-reveal className="flex flex-wrap items-center gap-3 pt-1">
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

          <div data-reveal className="lg:col-span-6">
            <div className="rounded-2xl border border-line/70 bg-panel-deep/70 p-3 shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
              <ProjectPreview preview={project.preview} cover={project.cover} />
            </div>
          </div>
        </div>

        <dl
          data-reveal-group="soft"
          className="mt-10 grid grid-cols-1 gap-3 pb-12 sm:grid-cols-3 lg:mt-12"
        >
          {project.metrics.map((metric) => (
            <div
              key={metric.id}
              data-reveal
              className="flex items-center justify-between gap-4 rounded-2xl border border-line/70 bg-panel/60 px-5 py-4"
            >
              <dt className="text-xs leading-6 text-muted">{metric.label}</dt>
              <dd
                dir="ltr"
                className={`text-end font-mono text-sm font-bold leading-6 ${TONE[metric.tone]}`}
              >
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
