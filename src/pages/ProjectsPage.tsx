import { useState } from "react";

import type { SiteContent } from "../content/types";
import { ProjectCard } from "../components/projects/ProjectCard";
import { PageStack } from "../components/motion/PageStack";
import { ProjectFilters } from "../components/projects/ProjectFilters";
import { Icon } from "../components/ui/Icon";
import { localizeUrl } from "../routes/locale";

export function ProjectsPage({ content }: { content: SiteContent }) {
  const copy = content.pages.projects;
  const [active, setActive] = useState("all");

  const projects =
    active === "all"
      ? copy.projects
      : copy.projects.filter((project) => project.category === active);

  return (
    <PageStack>
      <section className="relative mx-auto w-full max-w-7xl px-6 pt-28 lg:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 end-0 h-72 w-72 rounded-full bg-accent/5 blur-[120px]"
        />

        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl" data-reveal-group>
            <span
              data-reveal
              className="inline-flex items-center gap-2 rounded-full bg-panel px-3 py-1.5"
            >
              <span className="h-2 w-2 animate-ping rounded-full bg-accent" />
              <bdi className="font-mono text-[10px] uppercase tracking-widest text-accent">
                {copy.eyebrow}
              </bdi>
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

          <div data-reveal className="flex flex-col items-start gap-1 lg:items-end">
            <span className="text-[11px] text-muted">{copy.stat.label}</span>
            <span className="flex items-center gap-2">
              <bdi dir="ltr" className="font-mono text-2xl font-bold text-accent">
                {copy.stat.value}
              </bdi>
              <Icon name="verified" className="h-5 w-5 text-accent" />
            </span>
            <span dir="ltr" className="font-mono text-[10px] text-tech">
              {copy.stat.note}
            </span>
          </div>
        </div>

        <div data-reveal className="mt-10 border-b border-line/60 pb-4">
          <ProjectFilters
            filters={copy.filters}
            active={active}
            total={copy.projects.length}
            onSelect={setActive}
            label={copy.title}
          />
        </div>

        <p aria-live="polite" className="sr-only">
          {copy.resultPrefix} {projects.length}
        </p>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-10 lg:py-14">
        {projects.length > 0 ? (
          <div className="flex flex-col gap-8" data-reveal-group="soft">
            {projects.map((project) => {
              const index = copy.projects.indexOf(project);
              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  mediaFirst={index % 2 === 1}
                  locale={content.locale}
                  index={index + 1}
                  detailsLabel={copy.detailsLabel}
                />
              );
            })}
          </div>
        ) : (
          <div
            data-reveal
            className="flex flex-col items-center gap-4 rounded-xl border border-line bg-panel/60 p-10 text-center"
          >
            <Icon name="alert" className="h-8 w-8 text-accent" />
            <p className="text-base text-ink">{copy.empty}</p>
            <button
              type="button"
              onClick={() => setActive("all")}
              className="rounded-full bg-accent px-5 py-2 text-sm font-bold text-accent-ink"
            >
              {copy.reset}
            </button>
          </div>
        )}
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 pb-20">
        <div
          data-reveal
          className="relative overflow-hidden rounded-2xl bg-panel-deep p-7 lg:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 end-0 h-72 w-72 rounded-full bg-accent/5 blur-[100px]"
          />

          <div className="relative z-10 flex flex-col items-center justify-between gap-8 lg:flex-row">
            <div className="max-w-2xl space-y-3 text-center lg:text-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1">
                <Icon name="verified" className="h-4 w-4 text-accent" />
                <span className="text-[11px] text-accent">{copy.closing.pill}</span>
              </span>
              <span
                dir="ltr"
                className="block font-mono text-[10px] uppercase tracking-widest text-accent"
              >
                {copy.closing.eyebrow}
              </span>
              <h2 className="text-2xl font-black leading-tight tracking-tight text-ink sm:text-3xl">
                {copy.closing.title}
              </h2>
              <p className="text-sm leading-7 text-muted">{copy.closing.summary}</p>
            </div>

            <div className="flex w-full flex-col items-center gap-3 sm:flex-row lg:w-auto">
              <a
                href={localizeUrl("/#contact", content.locale)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-ink shadow-[0_0_24px_var(--accent-glow)] transition-all hover:brightness-110 active:scale-[0.98] sm:w-auto"
              >
                {copy.closing.primary}
                <Icon name="bolt" className="h-4 w-4" />
              </a>
              <a
                href={localizeUrl("/services/", content.locale)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-accent bg-panel px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-accent/10 hover:text-accent sm:w-auto"
              >
                <Icon name="code" className="h-4 w-4 text-accent" />
                {copy.closing.secondary}
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageStack>
  );
}
