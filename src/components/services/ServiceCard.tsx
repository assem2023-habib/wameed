import type { ServicePageCard } from "../../content/types";
import { useTilt } from "../motion/useTilt";
import { Icon, type IconName } from "../ui/Icon";
import { BackendArt, DashboardArt } from "../visuals/OpsArt";
import { MobileArt, WebArt } from "../visuals/ServiceArt";
import { StageFrame } from "../visuals/StageFrame";

const SERVICE_ICONS: Record<string, IconName> = {
  mobile: "phone",
  web: "globe",
  dashboard: "grid",
  backend: "server",
};

function ServiceVisual({ id }: { id: string }) {
  if (id === "mobile") return <MobileArt />;
  if (id === "backend") return <BackendArt />;
  if (id === "dashboard") return <DashboardArt />;
  return <WebArt />;
}

export function ServiceCard({
  card,
  href,
  deliverablesLabel,
  technologiesLabel,
  detailsLabel,
}: {
  card: ServicePageCard;
  href: string;
  deliverablesLabel: string;
  technologiesLabel: string;
  detailsLabel: string;
}) {
  const tilt = useTilt<HTMLElement>();

  return (
    <article ref={tilt} data-tilt data-reveal className="w-card group">
      <StageFrame
        tag={card.module}
        icon={SERVICE_ICONS[card.serviceId] ?? "globe"}
        art={<ServiceVisual id={card.serviceId} />}
        stageClassName="w-stage--service"
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold leading-7 text-ink transition-colors group-hover:text-accent">
            <a href={href}>{card.title}</a>
          </h3>
          <span
            dir="ltr"
            className="shrink-0 rounded bg-panel-deep px-2 py-1 font-mono text-[9.5px] text-muted ring-1 ring-line/60"
          >
            {card.tag}
          </span>
        </div>

        <p className="mt-3 text-sm leading-7 text-muted">{card.summary}</p>

        <div className="mt-4 border-t border-line/60 pt-4">
          <h4 className="flex items-center gap-1.5 font-mono text-[11px] tracking-wide text-ink">
            <Icon name="terminal" className="h-3.5 w-3.5 text-accent" />
            {deliverablesLabel}
          </h4>
          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {card.deliverables.map((deliverable) => (
              <li
                key={deliverable}
                className="flex items-start gap-2 text-xs leading-6 text-muted"
              >
                <Icon
                  name="check"
                  className="mt-1 h-3.5 w-3.5 shrink-0 text-accent"
                />
                {deliverable}
              </li>
            ))}
          </ul>
        </div>

        <a
          href={href}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-accent transition-colors hover:text-ink"
        >
          {detailsLabel}
          <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" />
        </a>

        <div className="w-chips">
          <span className="font-mono text-[11px] text-muted">
            {technologiesLabel}
          </span>
          {card.technologies.map((technology) => (
            <span key={technology} dir="ltr" className="w-chip">
              {technology}
            </span>
          ))}
        </div>
      </StageFrame>
    </article>
  );
}
