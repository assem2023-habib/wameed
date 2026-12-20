import type { ProjectApp, ProjectDetailCopy } from "../../content/types";
import { ProjectGallery } from "./ProjectGallery";
import { ProjectLinks } from "./ProjectLinks";

/** تطبيقات المشروع: لكل تطبيق جمهوره وروابطه وصوره. */
export function ProjectApps({
  apps,
  copy,
}: {
  apps?: ProjectApp[];
  copy: ProjectDetailCopy;
}) {
  if (!apps?.length) return null;

  return (
    <div className="flex flex-col gap-5">
      {apps.map((app) => (
        <article key={app.id} className="rounded-xl border border-line bg-panel/70 p-5 lg:p-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="text-lg font-bold text-ink">{app.name}</h3>
            <span
              dir="ltr"
              className="rounded bg-panel-deep px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent"
            >
              {app.audience}
            </span>
          </div>
          {app.summary ? <p className="mt-2 text-sm leading-7 text-muted">{app.summary}</p> : null}
          {app.links?.length ? (
            <div className="mt-4">
              <ProjectLinks links={app.links} />
            </div>
          ) : null}
          {app.gallery?.length ? (
            <div className="mt-5">
              <ProjectGallery images={app.gallery} copy={copy} />
            </div>
          ) : null}
        </article>
      ))}
    </div>
  );
}
