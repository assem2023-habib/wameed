import type { ServicePageCard } from "../../content/types";
import { Icon, type IconName } from "../ui/Icon";
import { useTilt } from "../motion/useTilt";

const SERVICE_ICONS: Record<string, IconName> = {
  mobile: "phone",
  web: "globe",
  dashboard: "grid",
  backend: "server",
};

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
    <article
      ref={tilt}
      data-tilt
      data-reveal
      className="group relative flex flex-col justify-between rounded-xl border border-line bg-panel/70 p-6 transition-all duration-300 hover:border-accent/60 hover:shadow-[0_0_24px_var(--accent-soft)]"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-line bg-panel-deep text-accent">
              <Icon
                name={SERVICE_ICONS[card.serviceId] ?? "globe"}
                className="h-6 w-6"
              />
            </span>
            <div>
              <span dir="ltr" className="font-mono text-[10px] text-accent">
                {card.module}
              </span>
              <h3 className="mt-1 text-lg font-bold leading-7 text-ink transition-colors group-hover:text-accent">
                <a href={href}>{card.title}</a>
              </h3>
            </div>
          </div>

          <span
            dir="ltr"
            className="shrink-0 rounded bg-panel-deep px-2.5 py-1 font-mono text-[10px] text-muted ring-1 ring-line/60"
          >
            {card.tag}
          </span>
        </div>

        <p className="mt-4 text-sm leading-7 text-muted">{card.summary}</p>

        <div className="mt-5 border-t border-line/60 pt-4">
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
      </div>

      <div>
        <a
          href={href}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-accent transition-colors hover:text-ink"
        >
          {detailsLabel}
          <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" />
        </a>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
          <span className="font-mono text-[11px] text-muted">
            {technologiesLabel}
          </span>
          {card.technologies.map((technology) => (
            <span
              key={technology}
              dir="ltr"
              className="rounded-full border border-line bg-panel-deep px-2.5 py-0.5 font-mono text-[11px] leading-5 text-ink"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
