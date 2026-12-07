import type { CSSProperties, ReactNode } from "react";

import type { SamaContent } from "../../content/sama/sama.types";
import { ProjectArt } from "./ProjectArt";
import { SamaSliderNav } from "./SamaSliderNav";
import { useSamaCarousel } from "./useSamaCarousel";

const HUES = [190, 265, 155, 215, 20, 320];

const ICONS: Record<string, ReactNode> = {
  "flutter-apps": (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </>
  ),
  ai: (
    <>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  dashboards: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M7 14v-3M12 14V8M17 14v-5M8 21h8" />
    </>
  ),
  commerce: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 7h8M8 11h2M12 11h2M8 15h2M12 15h2" />
    </>
  ),
  maintenance: (
    <path d="M14.5 6.5a4 4 0 0 0-5 5L3 18l3 3 6.5-6.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z" />
  ),
  consulting: (
    <>
      <path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z" />
      <path d="M9 11h6M9 14h3" />
    </>
  ),
};

/** p4: طريقة العمل الأربع، وست بطاقات خدمات تفتح نافذة التفاصيل. */
export function SamaServicesSection({
  content,
  onOpen,
}: {
  content: SamaContent;
  onOpen: (id: string) => void;
}) {
  const { services } = content;
  // على الهاتف: صفّان من البطاقات، 4 ظاهرة ثم 6 على الشاشات الأوسع.
  const slider = useSamaCarousel({ count: services.items.length, perPage: 4, perPageWide: 6, delay: 5000 });

  return (
    <section className="s-page" id="p4">
      <div className="s-orb a" />
      <div className="s-orb b" />
      <div className="s-inner">
        <div className="s-copy">
          <span className="s-eyebrow">{services.eyebrow}</span>
          <h2>
            {services.titleLead} <span className="s-accent">{services.titleAccent}</span>
          </h2>
          <p className="s-about-text">{services.note}</p>

          <ol className="s-steps">
            {services.steps.map((step, i) => (
              <li key={step.id}>
                <b>{String(i + 1).padStart(2, "0")}</b>
                <div>
                  <h4>{step.title}</h4>
                  <p>{step.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="s-visual">
          <div className="s-svs" ref={slider.trackRef}>
            {services.items.map((item, i) => (
              <button
                className="s-sv"
                type="button"
                key={item.id}
                onClick={() => onOpen(item.id)}
                aria-haspopup="dialog"
                style={{ "--h": HUES[i] ?? 200 } as CSSProperties}
              >
                <span className="s-sv-art">
                  <ProjectArt hue={HUES[i] ?? 200} />
                </span>
                <span className="s-sv-body">
                  <h3>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {ICONS[item.id]}
                    </svg>
                    {item.title}
                  </h3>
                  <p>{item.summary}</p>
                </span>
                <span className="s-pj-go" aria-hidden="true">
                  ↗
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <SamaSliderNav
        labels={content.nav.slider}
        page={slider.page}
        pages={slider.pages}
        onGo={slider.goTo}
      />
      <div className="s-scrollhint">
        <i />
        {content.hero.scrollHint}
      </div>
    </section>
  );
}
