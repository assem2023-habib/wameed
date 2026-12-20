import { useState } from "react";

import type { ProjectApp, ProjectDetailCopy } from "../../content/types";
import { ProjectGallery } from "./ProjectGallery";
import { ProjectLinks } from "./ProjectLinks";

/** تطبيقات المشروع: ألسنة لكل جمهور مع روابطه وصوره. */
export function ProjectApps({
  apps,
  copy,
}: {
  apps?: ProjectApp[];
  copy: ProjectDetailCopy;
}) {
  const [active, setActive] = useState(0);
  if (!apps?.length) return null;
  const app = apps[Math.min(active, apps.length - 1)];

  return (
    <div className="flex flex-col gap-6">
      {apps.length > 1 ? (
        <div
          role="group"
          aria-label={copy.appsTitle}
          className="flex w-fit max-w-full flex-wrap gap-2 rounded-full border border-line/70 bg-panel/60 p-1.5"
        >
          {apps.map((item, index) => {
            const selected = item.id === app.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(index)}
                className={`rounded-full px-4 py-2 text-sm transition-colors ${
                  selected
                    ? "bg-accent font-bold text-accent-ink shadow-[0_0_14px_var(--accent-glow)]"
                    : "text-muted hover:text-ink"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      ) : null}

      <article
        key={app.id}
        className="flex flex-col gap-5 rounded-2xl border border-line/70 bg-panel/60 p-5 lg:p-7"
      >
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-xl font-black text-ink">{app.name}</h3>
          <span
            dir="ltr"
            className="rounded-md border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent"
          >
            {app.audience}
          </span>
        </div>
        {app.summary ? <p className="text-sm leading-7 text-muted">{app.summary}</p> : null}
        {app.links?.length ? <ProjectLinks links={app.links} /> : null}
        {app.gallery?.length ? <ProjectGallery images={app.gallery} copy={copy} /> : null}
      </article>
    </div>
  );
}
