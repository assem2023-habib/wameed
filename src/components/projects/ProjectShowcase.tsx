import type { Project, ProjectDetailCopy } from "../../content/types";
import { ProjectApps } from "./ProjectApps";
import { ProjectGallery } from "./ProjectGallery";
import { ProjectLinks } from "./ProjectLinks";

const EYEBROW = "font-mono text-[11px] tracking-[0.3em] text-accent";
const HEADING = "mt-3 text-2xl font-black tracking-tight text-ink sm:text-3xl";

function SectionHead({
  eyebrow = "SHOWCASE",
  title,
}: {
  eyebrow?: string;
  title: string;
}) {
  return (
    <div data-reveal>
      <span className={EYEBROW}>{eyebrow}</span>
      <h2 className={HEADING}>{title}</h2>
    </div>
  );
}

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
        <section className="border-t border-line/60 bg-panel-deep/30">
          <div className="mx-auto w-full max-w-7xl px-6 py-14 lg:py-16">
            <SectionHead eyebrow="GALLERY // SHOWCASE" title={copy.galleryTitle} />
            <div className="mt-8">
              <ProjectGallery images={gallery} copy={copy} />
            </div>
          </div>
        </section>
      ) : null}

      {links.length ? (
        <section className="border-t border-line/60">
          <div className="mx-auto w-full max-w-7xl px-6 py-14 lg:py-16">
            <SectionHead eyebrow="LINKS // DESTINATIONS" title={copy.linksTitle} />
            <div data-reveal className="mt-8">
              <ProjectLinks links={links} />
            </div>
          </div>
        </section>
      ) : null}

      {apps.length ? (
        <section className="border-t border-line/60 bg-panel-soft/30">
          <div className="mx-auto w-full max-w-7xl px-6 py-14 lg:py-16">
            <SectionHead eyebrow="APPS // PER AUDIENCE" title={copy.appsTitle} />
            <div data-reveal className="mt-8">
              <ProjectApps apps={apps} copy={copy} />
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
