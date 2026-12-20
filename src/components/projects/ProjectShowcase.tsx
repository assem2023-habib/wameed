import type { Project, ProjectDetailCopy } from "../../content/types";
import { ProjectApps } from "./ProjectApps";
import { ProjectGallery } from "./ProjectGallery";
import { ProjectLinks } from "./ProjectLinks";

/** أقسام المعرض الإضافية في صفحة تفاصيل المشروع: الصور والروابط والتطبيقات. */
export function ProjectShowcase({
  project,
  copy,
}: {
  project: Project;
  copy: ProjectDetailCopy;
}) {
  const gallery = project.gallery ?? [];
  const apps = project.apps ?? [];
  const links = project.links ?? [];
  if (!gallery.length && !apps.length && !links.length) return null;

  return (
    <>
      {gallery.length ? (
        <section className="border-t border-line/60">
          <div className="mx-auto w-full max-w-7xl px-6 py-14 lg:py-16">
            <h2 data-reveal className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {copy.galleryTitle}
            </h2>
            <div data-reveal className="mt-8">
              <ProjectGallery images={gallery} copy={copy} />
            </div>
          </div>
        </section>
      ) : null}

      {links.length ? (
        <section className="border-t border-line/60">
          <div className="mx-auto w-full max-w-7xl px-6 py-14 lg:py-16">
            <h2 data-reveal className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {copy.linksTitle}
            </h2>
            <div data-reveal className="mt-6">
              <ProjectLinks links={links} />
            </div>
          </div>
        </section>
      ) : null}

      {apps.length ? (
        <section className="border-t border-line/60 bg-panel-soft/40">
          <div className="mx-auto w-full max-w-7xl px-6 py-14 lg:py-16">
            <h2 data-reveal className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {copy.appsTitle}
            </h2>
            <div data-reveal className="mt-8">
              <ProjectApps apps={apps} copy={copy} />
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
