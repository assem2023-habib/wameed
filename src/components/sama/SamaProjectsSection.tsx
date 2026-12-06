import type { CSSProperties } from "react";

import type { SamaContent } from "../../content/sama/sama.types";
import { ProjectArt } from "./ProjectArt";

/** p5: عشر بطاقات مشاريع في شبكة 5×2، كل واحدة تفتح نافذة تفاصيلها. */
export function SamaProjectsSection({
  content,
  onOpen,
}: {
  content: SamaContent;
  onOpen: (id: string) => void;
}) {
  const { projects } = content;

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
          <div className="s-pjs">
            {projects.items.map((project, i) => (
              <button
                className="s-pj"
                type="button"
                key={project.id}
                onClick={() => onOpen(project.id)}
                aria-haspopup="dialog"
                style={{ "--h": project.hue, "--i": i } as CSSProperties}
              >
                <span className="s-pj-art">
                  <ProjectArt hue={project.hue} />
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
            ))}
          </div>
        </div>
      </div>
      <div className="s-scrollhint">
        <i />
        {content.hero.scrollHint}
      </div>
    </section>
  );
}
