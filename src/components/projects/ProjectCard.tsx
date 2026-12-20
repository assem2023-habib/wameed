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
  index,
  detailsLabel,
}: {
  project: Project;
  mediaFirst: boolean;
  locale: Locale;
  index: number;
  detailsLabel: string;
}) {
  const [telemetryOpen, setTelemetryOpen] = useState(false);
  const telemetry = project.telemetry;
  const tilt = useTilt<HTMLElement>(3);
  const detailHref = localizeUrl(`/projects/${project.id}/`, locale);

  return (
    <article
      ref={tilt}
      data-tilt
      data-reveal
      className="group relative overflow-hidden rounded-2xl border border-line/70 bg-panel/70 shadow-[0_18px_50px_rgba(0,0,0,0.3)] backdrop-blur-sm transition-[border-color,box-shadow] duration-300 hover:border-accent/45 hover:shadow-[0_22px_60px_rgba(0,0,0,0.38),0_0_34px_var(--accent-soft)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div
          className={`flex flex-col justify-center gap-3 bg-panel-deep/40 p-4 lg:col-span-6 lg:p-5 ${
            mediaFirst ? "lg:order-2" : ""
          }`}
        >
          <ProjectPreview preview={project.preview} cover={project.cover} />

          {telemetry ? (
            <div
              id={`telemetry-${project.id}`}
              hidden={!telemetryOpen}
              className="rounded-lg border border-line/60 bg-panel-soft p-3 font-mono text-[10px] leading-5 text-muted"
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

        <div
          className={`flex flex-col gap-5 p-6 lg:col-span-6 lg:p-8 ${
            mediaFirst ? "lg:order-1" : ""
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              dir="ltr"
              className="rounded-md border border-accent/25 bg-accent/10 px-2.5 py-1 font-mono text-[10px] tracking-wider text-accent"
            >
              {project.badge}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span dir="ltr" className="font-mono text-[10px] text-muted">
                {project.meta}
              </span>
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            <span dir="ltr" className="font-mono text-[11px] tracking-[0.3em] text-muted/70">
              {String(index).padStart(2, "0")}
            </span>
            <h2 className="text-xl font-black leading-8 text-ink sm:text-2xl">
              <a href={detailHref} className="transition-colors group-hover:text-accent">
                {project.title}
              </a>
            </h2>
            <p className="text-sm leading-7 text-muted">{project.summary}</p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {project.metrics.map((metric) => (
              <div
                key={metric.id}
                className="rounded-lg border border-line/60 bg-panel-deep/50 px-3 py-2.5"
              >
                <span className="block truncate text-[10px] leading-5 text-muted">
                  {metric.label}
                </span>
                <span
                  dir="ltr"
                  className={`mt-0.5 block break-words font-mono text-[13px] font-bold leading-5 ${TONE[metric.tone]}`}
                >
                  {metric.value}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[11px] text-muted">{project.techLabel}</span>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((technology) => (
                <span
                  key={technology.label}
                  dir="ltr"
                  className={`rounded-md border border-line/50 bg-panel-deep/50 px-2 py-0.5 font-mono text-[10px] leading-5 ${
                    technology.accent ? "text-accent" : "text-ink"
                  }`}
                >
                  {technology.label}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={detailHref}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink shadow-[0_0_16px_var(--accent-glow)] transition-all hover:shadow-[0_0_24px_var(--accent-glow)] hover:brightness-110 active:scale-[0.98]"
            >
              {detailsLabel}
              <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" />
            </a>
            <a
              href={localizeUrl("/#contact", locale)}
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm text-ink transition-colors hover:border-accent/60 hover:text-accent"
            >
              {project.cta}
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
      </div>
    </article>
  );
}
