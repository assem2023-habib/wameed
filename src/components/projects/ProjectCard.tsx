import { useState } from "react";

import type { Locale, Project } from "../../content/types";
import { localizeUrl } from "../../routes/locale";
import { Icon } from "../ui/Icon";
import { useTilt } from "../motion/useTilt";
import { ProjectPreview } from "./ProjectPreview";

const TONE: Record<string, string> = {
  accent: "text-accent",
  ink: "text-ink",
  primary: "text-tech",
};

export function ProjectCard({
  project,
  mediaFirst,
  locale,
}: {
  project: Project;
  mediaFirst: boolean;
  locale: Locale;
}) {
  const [telemetryOpen, setTelemetryOpen] = useState(false);
  const telemetry = project.telemetry;
  const tilt = useTilt<HTMLElement>(5);

  return (
    <article
      ref={tilt}
      data-tilt
      data-reveal
      className="relative overflow-hidden rounded-xl bg-panel shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition-shadow duration-300 hover:shadow-[0_0_28px_var(--accent-soft)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div
          className={`flex flex-col justify-between gap-5 p-6 lg:col-span-7 lg:p-8 ${
            mediaFirst ? "lg:order-2" : ""
          }`}
        >
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span
                dir="ltr"
                className="rounded bg-canvas px-2 py-1 font-mono text-[10px] tracking-wider text-accent"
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

            <h2 className="text-xl font-bold leading-8 text-ink sm:text-2xl">
              <a
                href={localizeUrl(`/projects/${project.id}/`, locale)}
                className="transition-colors hover:text-accent"
              >
                {project.title}
              </a>
            </h2>
            <p className="text-sm leading-7 text-muted">{project.summary}</p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {project.metrics.map((metric) => (
              <div key={metric.id} className="rounded bg-panel-soft p-3">
                <span className="block text-[11px] leading-5 text-muted">
                  {metric.label}
                </span>
                <span
                  dir="ltr"
                  className={`block font-mono text-sm font-bold leading-6 ${TONE[metric.tone]}`}
                >
                  {metric.value}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[11px] text-muted">{project.techLabel}</span>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology.label}
                  dir="ltr"
                  className={`rounded bg-panel-soft px-2.5 py-1 font-mono text-[11px] leading-5 ${
                    technology.accent ? "text-accent" : "text-ink"
                  }`}
                >
                  {technology.label}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={localizeUrl("/#contact", locale)}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink shadow-[0_0_16px_var(--accent-glow)] transition-all hover:shadow-[0_0_24px_var(--accent-glow)] hover:brightness-110 active:scale-[0.98]"
            >
              {project.cta}
              <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" />
            </a>

            {telemetry ? (
              <button
                type="button"
                aria-expanded={telemetryOpen}
                aria-controls={`telemetry-${project.id}`}
                onClick={() => setTelemetryOpen((value) => !value)}
                className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-xs text-ink transition-colors hover:border-accent/60 hover:text-accent"
              >
                <Icon name="terminal" className="h-4 w-4" />
                {telemetry.label}
              </button>
            ) : null}

            {project.aside ? (
              <span className="inline-flex items-center gap-1.5 text-[11px] text-muted">
                <Icon name="speed" className="h-4 w-4 text-accent" />
                <bdi>{project.aside}</bdi>
              </span>
            ) : null}
          </div>
        </div>

        <div
          className={`flex flex-col gap-3 bg-panel-deep p-4 lg:col-span-5 ${
            mediaFirst ? "lg:order-1" : ""
          }`}
        >
          <ProjectPreview preview={project.preview} cover={project.cover} />

          {telemetry ? (
            <div
              id={`telemetry-${project.id}`}
              hidden={!telemetryOpen}
              className="rounded bg-panel-soft p-3 font-mono text-[10px] leading-5 text-muted"
            >
              <div className="flex items-center justify-between text-accent">
                <span dir="ltr">{telemetry.title}</span>
                <span dir="ltr">{telemetry.tag}</span>
              </div>
              {telemetry.lines.map((line) => (
                <span key={line} dir="ltr" className="mt-1 block">
                  {line}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
