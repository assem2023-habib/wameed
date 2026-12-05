import type { QualityItem, SectionHeader } from "../../content/types";
import { Icon, type IconName } from "../ui/Icon";

const QUALITY_ICONS: Record<string, IconName> = {
  code: "code",
  security: "shield",
  performance: "speed",
  support: "verified",
};

export function QualitySection({
  copy,
  items,
}: {
  copy: SectionHeader;
  items: QualityItem[];
}) {
  return (
    <section data-reveal className="border-t border-line/60 bg-panel-soft/40">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 lg:py-20">
        <div className="flex flex-col gap-2 pb-8">
          <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
            <bdi>{copy.eyebrow}</bdi>
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {copy.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-line bg-panel-deep p-5 transition-colors hover:border-accent/40"
            >
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded border border-line bg-panel text-accent">
                <Icon
                  name={QUALITY_ICONS[item.id] ?? "verified"}
                  className="h-5 w-5"
                />
              </span>
              <h3 className="text-base font-bold leading-7 text-ink">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-6 text-muted">{item.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
