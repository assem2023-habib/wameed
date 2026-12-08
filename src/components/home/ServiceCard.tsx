import type { CSSProperties } from "react";

import type { Service } from "../../content/types";
import { useTilt } from "../motion/useTilt";
import type { IconName } from "../ui/Icon";
import { BackendArt, DashboardArt } from "../visuals/OpsArt";
import { MobileArt, WebArt } from "../visuals/ServiceArt";
import { StageFrame } from "../visuals/StageFrame";

const SERVICE_ICONS: Record<string, IconName> = {
  mobile: "phone",
  web: "globe",
  dashboard: "grid",
  backend: "server",
};

const SERVICE_TAGS: Record<string, string> = {
  mobile: "MOBILE",
  web: "WEB",
  dashboard: "DASHBOARD",
  backend: "BACKEND",
};

function ServiceVisual({ id }: { id: string }) {
  if (id === "mobile") return <MobileArt />;
  if (id === "backend") return <BackendArt />;
  if (id === "dashboard") return <DashboardArt />;
  return <WebArt />;
}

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
      className="w-card group"
    >
      <StageFrame
        tag={SERVICE_TAGS[service.id] ?? "SERVICE"}
        icon={SERVICE_ICONS[service.id] ?? "globe"}
        art={<ServiceVisual id={service.id} />}
        stageClassName="w-stage--service"
      >
        <h3 className="text-xl font-bold text-ink transition-colors group-hover:text-accent">
          <a href={href}>{service.title}</a>
        </h3>
        <p className="mb-4 mt-2 text-[15px] leading-7 text-muted">
          {service.summary}
        </p>

        <div className="w-chips">
          <span className="me-1 text-xs text-ink/70">{technologiesLabel}</span>
          {service.technologies.map((technology) => (
            <span key={technology} dir="ltr" className="w-chip">
              {technology}
            </span>
          ))}
        </div>
      </StageFrame>
    </article>
  );
}
