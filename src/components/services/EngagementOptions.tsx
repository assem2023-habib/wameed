import type { EngagementTier, Locale, SectionHeader } from "../../content/types";
import { localizeUrl } from "../../routes/locale";
import { Icon } from "../ui/Icon";

function TierCard({ tier, locale }: { tier: EngagementTier; locale: Locale }) {
  const featured = tier.featured === true;

  return (
    <article
      className={`relative flex flex-col justify-between gap-4 overflow-hidden rounded-xl p-6 ${
        featured
          ? "border-2 border-accent bg-panel shadow-[0_0_24px_var(--accent-soft)]"
          : "border border-line bg-panel/60"
      }`}
    >
      <span
        aria-hidden="true"
        className={
          featured
            ? "absolute inset-x-0 top-0 h-1.5 bg-accent"
            : "absolute end-0 top-0 h-1 w-24 bg-muted/40"
        }
      />

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <span
            dir="ltr"
            className={`font-mono text-[10px] tracking-wide ${
              featured ? "font-bold text-accent" : "text-muted"
            }`}
          >
            {tier.eyebrow}
          </span>
          {featured && tier.badge ? (
            <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold text-accent-ink">
              {tier.badge}
            </span>
          ) : null}
        </div>

        <h3
          className={`text-lg leading-7 text-ink ${
            featured ? "font-black" : "font-bold"
          }`}
        >
          {tier.title}
        </h3>
        <p className="text-sm leading-7 text-muted">{tier.summary}</p>

        <div
          className={`flex flex-col gap-2 rounded-lg border bg-panel-deep p-3 ${
            featured ? "border-accent/30" : "border-line/60"
          }`}
        >
          {tier.specs.map((spec) => (
            <div
              key={spec.label}
              className="flex items-center justify-between gap-2 font-mono text-[11px] leading-5"
            >
              <span className="text-muted">{spec.label}</span>
              <span
                dir="ltr"
                className={`font-bold ${spec.accent ? "text-accent" : "text-ink"}`}
              >
                {spec.value}
              </span>
            </div>
          ))}
        </div>

        <ul className="flex flex-col gap-2">
          {tier.includes.map((item) => (
            <li
              key={item}
              className={`flex items-start gap-2 text-xs leading-6 ${
                featured ? "text-ink" : "text-muted"
              }`}
            >
              <Icon
                name="check"
                className="mt-1 h-3.5 w-3.5 shrink-0 text-accent"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <a
        href={localizeUrl("/#contact", locale)}
        className={`mt-2 inline-flex w-full items-center justify-center rounded-full py-2.5 text-sm font-bold transition-all ${
          featured
            ? "bg-accent text-accent-ink shadow-[0_0_16px_var(--accent-glow)] hover:shadow-[0_0_24px_var(--accent-glow)]"
            : "border border-line bg-panel-deep text-ink hover:bg-accent hover:text-accent-ink"
        }`}
      >
        {tier.cta}
      </a>
    </article>
  );
}

export function EngagementOptions({
  copy,
  tiers,
  locale,
}: {
  copy: SectionHeader;
  tiers: EngagementTier[];
  locale: Locale;
}) {
  return (
    <section data-reveal className="border-t border-line/60">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 lg:py-20">
        <div className="flex flex-col gap-2 pb-8">
          <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
            <bdi>{copy.eyebrow}</bdi>
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {copy.title}
          </h2>
          {copy.summary ? (
            <p className="max-w-2xl text-sm leading-7 text-muted">
              {copy.summary}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {tiers.map((tier) => (
            <TierCard key={tier.id} tier={tier} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}
