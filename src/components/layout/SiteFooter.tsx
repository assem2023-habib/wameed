import type { HomeFooter, Service, SiteSettings } from "../../content/types";
import { BrandLockup } from "./BrandMark";

const CHANNEL_KEYS = ["whatsapp", "telegram", "email", "github"] as const;

export function SiteFooter({
  site,
  footer,
  services,
}: {
  site: SiteSettings;
  footer: HomeFooter;
  services: Service[];
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line/60 bg-panel">
      <div className="mx-auto w-full max-w-7xl px-6 py-12">
        {/* على الهاتف عمودان لكل سطر بدل عمود واحد: الهوية بجانب الجاهزية، ثم الاستوديو بجانب القنوات. */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-4 md:gap-x-8">
          <div className="min-w-0">
            <BrandLockup name={site.name} />
            <p className="mt-4 text-sm leading-7 text-muted">{footer.intro}</p>
          </div>

          <div className="min-w-0 max-md:order-3">
            <h2 className="text-sm font-bold text-ink">{footer.studio}</h2>
            <ul className="mt-3 space-y-2">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 max-md:order-4">
            <h2 className="text-sm font-bold text-ink">{footer.channels}</h2>
            <ul className="mt-3 space-y-2">
              {CHANNEL_KEYS.map((key) => {
                const href = site.channelLinks?.[key];
                const label = site.channels[key];
                return (
                  <li key={key}>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted transition-colors hover:text-accent"
                      >
                        {label}
                      </a>
                    ) : (
                      <span className="text-sm text-muted">{label}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="min-w-0 max-md:order-2">
            <h2 className="text-sm font-bold text-ink">{footer.availability}</h2>
            <div className="mt-3 rounded-xl bg-panel-deep p-3 ring-1 ring-line/60">
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-accent motion-safe:animate-pulse"
                />
                <span className="text-xs font-bold text-ink">
                  {footer.availabilityText}
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line/60 pt-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name} — {footer.rights}
          </p>
          <p
            dir="ltr"
            className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent"
          >
            Wameed software team
          </p>
        </div>
      </div>
    </footer>
  );
}
