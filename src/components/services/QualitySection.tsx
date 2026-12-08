import type { QualityItem, SectionHeader } from "../../content/types";
import { PillarArt } from "../visuals/PillarArt";
import { GlowCard, StageFrame } from "../visuals/StageFrame";
import type { IconName } from "../ui/Icon";

const QUALITY_ICONS: Record<string, IconName> = {
  code: "code",
  security: "shield",
  performance: "speed",
  support: "verified",
};

const QUALITY_TAGS: Record<string, string> = {
  code: "CLEAN CODE",
  security: "SECURITY",
  performance: "PERFORMANCE",
  support: "SUPPORT",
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
            <GlowCard key={item.id}>
              <StageFrame
                tag={QUALITY_TAGS[item.id] ?? "QUALITY"}
                icon={QUALITY_ICONS[item.id] ?? "verified"}
                art={<PillarArt id={item.id} />}
                stageClassName="w-stage--pillar"
              >
                <h3 className="text-base font-bold leading-7 text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-muted">
                  {item.summary}
                </p>
              </StageFrame>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
