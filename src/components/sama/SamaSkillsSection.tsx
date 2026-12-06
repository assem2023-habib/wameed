import type { CSSProperties } from "react";

import type { SamaContent } from "../../content/sama/sama.types";
import { useCountUp } from "./useCountUp";

/** p3: ست بطاقات مهارات و31 وسمًا، تتتابع ظهورًا بإزاحة --d. */
export function SamaSkillsSection({ content }: { content: SamaContent }) {
  const { skills } = content;
  const stats = useCountUp("p3");

  let offset = 0;

  return (
    <section className="s-page" id="p3">
      <div className="s-orb a" />
      <div className="s-orb b" />
      <div className="s-inner">
        <div className="s-copy">
          <span className="s-eyebrow">{skills.eyebrow}</span>
          <h2>
            {skills.titleLead} <span className="s-accent">{skills.titleAccent}</span>
          </h2>
          <p className="s-sk-note">{skills.note}</p>

          <div className="s-sk-stats" ref={stats}>
            {skills.stats.map((stat) => (
              <div className="s-fact" key={stat.id}>
                <strong>
                  <span data-count={stat.count} data-decimals={0}>
                    0
                  </span>
                  {stat.suffix ? <sup>{stat.suffix}</sup> : null}
                </strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="s-visual">
          <div className="s-skills">
            {skills.groups.map((group) => (
              <div
                className={`s-sk${group.id === "ai" ? " s-ai" : ""}`}
                key={group.id}
              >
                <h3>
                  {group.title} <small>{group.titleAlt}</small>
                </h3>
                <div className="s-chips">
                  {group.items.map((item) => {
                    const delay = offset;
                    offset += 0.04;
                    return (
                      <i key={item} style={{ "--d": delay.toFixed(2) } as CSSProperties}>
                        {item}
                      </i>
                    );
                  })}
                </div>
              </div>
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
