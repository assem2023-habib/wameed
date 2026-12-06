import type { SamaContent } from "../../content/sama/sama.types";
import { CatSLogo } from "./CatSLogo";

const ICONS = {
  location: (
    <>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  mail: (
    <>
      <path d="M4 6h16v12H4z" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  school: <path d="M9 3v4M15 3v4M4 9h16M5 5h14v15H5z" />,
};

/** p2: من أنا، الخط الزمني للخبرة، وبطاقة التعريف بحلقتها الدوارة. */
export function SamaAboutSection({ content }: { content: SamaContent }) {
  const { about } = content;

  return (
    <section className="s-page" id="p2">
      <div className="s-orb a" />
      <div className="s-orb b" />
      <div className="s-inner">
        <div className="s-copy">
          <span className="s-eyebrow">{about.eyebrow}</span>
          <h2>
            {about.titleLead} <span className="s-accent">{about.titleAccent}</span>
          </h2>
          <p className="s-about-text">{about.summary}</p>

          <div className="s-tl">
            {about.timeline.map((item) => (
              <div className="s-tl-item" key={item.id}>
                <div className="s-tl-top">
                  <h3>
                    {item.role}
                    {item.org ? ` · ${item.org}` : ""}
                  </h3>
                  <time>{item.period}</time>
                </div>
                <p>{item.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="s-visual">
          <div className="s-profile">
            <div className="s-ring">
              <b>
                <CatSLogo mono />
              </b>
            </div>
            <h3>{about.profile.name}</h3>
            <div className="sub">{about.profile.role}</div>

            <ul className="s-info">
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {ICONS.location}
                </svg>
                <span>{about.profile.location}</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {ICONS.mail}
                </svg>
                <span>{about.profile.email}</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {ICONS.school}
                </svg>
                <span>{about.profile.university}</span>
              </li>
            </ul>

            <div className="s-badges">
              {about.profile.badges.map((badge) => (
                <em key={badge}>{badge}</em>
              ))}
            </div>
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
