import type { CSSProperties } from "react";

import type { Service } from "../../content/types";
import { Icon, type IconName } from "../ui/Icon";
import { useTilt } from "../motion/useTilt";

const SERVICE_ICONS: Record<string, IconName> = {
  mobile: "phone",
  web: "globe",
  dashboard: "grid",
  backend: "server",
};

export function ServiceCard({
  service,
  href,
  technologiesLabel,
  index = 0,
}: {
  service: Service;
  href: string;
  technologiesLabel: string;
  index?: number;
}) {
  const tilt = useTilt<HTMLElement>();

  return (
    <article
      ref={tilt}
      data-tilt
      data-reveal
      style={
        {
          "--i": index,
          "--reveal-x": index % 2 ? "min(-55vw, -420px)" : "min(55vw, 420px)",
        } as CSSProperties
      }
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-panel ring-1 ring-line/70 transition-all duration-300 hover:ring-accent/45 hover:shadow-[0_0_36px_var(--accent-soft)]"
    >
      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-start justify-between gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-panel-deep text-accent ring-1 ring-line/60 transition-transform duration-300 group-hover:scale-105">
            <Icon
              name={SERVICE_ICONS[service.id] ?? "globe"}
              className="h-6 w-6"
            />
          </span>
          <span
            dir="ltr"
            className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
          >
            {service.id}
          </span>
        </div>

        <h3 className="mt-5 text-xl font-bold text-ink transition-colors group-hover:text-accent">
          <a href={href}>{service.title}</a>
        </h3>
        <p className="mb-6 mt-2 text-[15px] leading-7 text-muted">
          {service.summary}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-1.5 border-t border-line/60 pt-4">
          <span className="me-1 text-xs text-ink/70">{technologiesLabel}</span>
          {service.technologies.map((technology) => (
            <span
              key={technology}
              dir="ltr"
              className="rounded-brand bg-panel-deep px-2 py-0.5 font-mono text-[11px] leading-5 text-tech ring-1 ring-line/50"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
