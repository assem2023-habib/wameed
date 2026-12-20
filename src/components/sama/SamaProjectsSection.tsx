import { useEffect, useState, type CSSProperties } from "react";

import type { SamaContent } from "../../content/sama/sama.types";
import { pickImageSource, useSiteTheme } from "../projects/projectImage";
import { ProjectArt } from "./ProjectArt";
import { SamaSliderNav } from "./SamaSliderNav";
import { useSamaCarousel } from "./useSamaCarousel";

/** عدد البطاقات في صفحة سطح المكتب: صفّان من خمس بطاقات. */
const DESKTOP_PER_PAGE = 10;

/**
 * p5: بطاقات المشاريع في شبكة 5 أعمدة. على سطح المكتب ترقيم صفحات
 * (10 ثم البقية) بنفس شريط التنقل، وعلى الهاتف يبقى السلايدر الأفقي.
 */
export function SamaProjectsSection({
  content,
  onOpen,
}: {
  content: SamaContent;
  onOpen: (id: string) => void;
}) {
  const { projects } = content;
  const theme = useSiteTheme();
  const [desktop, setDesktop] = useState(false);
  const [desktopPage, setDesktopPage] = useState(0);
  const slider = useSamaCarousel({ count: projects.items.length, perPage: 4, perPageWide: 6, delay: 4500 });

  useEffect(() => {
    const query = window.matchMedia("(min-width: 901px)");
    const read = () => setDesktop(query.matches);
    read();
    query.addEventListener("change", read);
    return () => query.removeEventListener("change", read);
  }, []);

  const desktopPages = Math.max(1, Math.ceil(projects.items.length / DESKTOP_PER_PAGE));
  const page = desktop ? Math.min(desktopPage, desktopPages - 1) : slider.page;
  const pages = desktop ? desktopPages : slider.pages;
  const goTo = (target: number) =>
    desktop
      ? setDesktopPage(((target % desktopPages) + desktopPages) % desktopPages)
      : slider.goTo(target);
  const items = desktop
    ? projects.items.filter((_, i) => Math.floor(i / DESKTOP_PER_PAGE) === page)
    : projects.items;

  return (
    <section className="s-page" id="p5">
      <div className="s-orb a" />
      <div className="s-orb b" />
      <div className="s-inner">
        <div className="s-copy">
          <span className="s-eyebrow">{projects.eyebrow}</span>
          <h2>
            {projects.titleLead} <span className="s-accent">{projects.titleAccent}</span>
          </h2>
        </div>

        <div className="s-visual">
          <div className="s-pjs" ref={slider.trackRef}>
            {items.map((project, i) => {
              const coverSrc = project.cover ? pickImageSource(project.cover.sources, theme) : null;

              return (
                <button
                  className="s-pj"
                  type="button"
                  key={project.id}
                  onClick={() => onOpen(project.id)}
                  aria-haspopup="dialog"
                  style={{ "--h": project.hue, "--i": i } as CSSProperties}
                >
                  <span className={`s-pj-art${coverSrc ? " s-has-cover" : ""}`}>
                    {coverSrc && project.cover ? (
                      <img src={coverSrc} alt={project.cover.alt} loading="lazy" decoding="async" />
                    ) : (
                      <ProjectArt hue={project.hue} />
                    )}
                    <b>{project.indexLabel}</b>
                    {project.storeLink ? <span className="s-pj-store">Google Play</span> : null}
                  </span>
                  <span className="s-pj-body">
                    <em>{project.type}</em>
                    <strong>{project.title}</strong>
                    <span className="s-pj-d">{project.summary}</span>
                  </span>
                  <span className="s-pj-go" aria-hidden="true">
                    ↗
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <SamaSliderNav
        labels={content.nav.slider}
        page={page}
        pages={pages}
        onGo={goTo}
      />
      <div className="s-scrollhint">
        <i />
        {content.hero.scrollHint}
      </div>
    </section>
  );
}
