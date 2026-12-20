import type { Project, ProjectDetailCopy } from "../../content/types";
import { pickImageSource, useSiteTheme } from "./projectImage";

const EYEBROW = "font-mono text-[11px] tracking-[0.3em] text-accent";
const HEADING = "mt-3 text-2xl font-black tracking-tight text-ink sm:text-3xl";

/** قسم فيديو عرض المشروع: مشغّل فيديو أصلي بلا تشغيل تلقائي مع صورة الغلاف. */
export function ProjectVideo({
  project,
  copy,
}: {
  project: Project;
  copy: ProjectDetailCopy;
}) {
  const theme = useSiteTheme();
  if (!project.video) return null;
  const poster = project.cover ? pickImageSource(project.cover.sources, theme) : null;

  return (
    <section className="border-t border-line/60">
      <div className="mx-auto w-full max-w-7xl px-6 py-14 lg:py-16">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className={EYEBROW}>VIDEO // DEMO</span>
            <h2 className={HEADING}>{copy.videoTitle}</h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-muted">{copy.videoSummary}</p>
        </div>

        <div
          data-reveal
          className="mt-8 overflow-hidden rounded-2xl border border-line/70 bg-panel-deep/70 p-2 shadow-[0_24px_70px_rgba(0,0,0,0.35)] sm:p-3"
        >
          <video
            className="aspect-video w-full rounded-xl bg-black"
            controls
            playsInline
            preload="metadata"
            poster={poster ?? undefined}
            aria-label={copy.videoTitle}
          >
            <source src={project.video} type="video/mp4" />
            {copy.videoFallback}
          </video>
        </div>
      </div>
    </section>
  );
}
