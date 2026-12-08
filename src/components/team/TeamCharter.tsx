import type { CSSProperties } from "react";

import type { TeamPageCopy } from "../../content/types";
import { Icon, type IconName } from "../ui/Icon";
import { ChannelArt } from "../visuals/ChannelArt";
import { GlowCard, StageFrame } from "../visuals/StageFrame";

const VALUE_ICONS: Record<string, IconName> = {
  diamond: "diamond",
  palette: "palette",
  speed: "speed",
  verified: "verified",
  wallet: "wallet",
  clock: "clock",
  shield: "shield",
};

const CHANNEL_TAGS: Record<string, string> = {
  direct: "DIRECT",
  channel: "GROUP",
  handover: "FULL IP",
};

export function TeamCharter({ copy }: { copy: TeamPageCopy["charter"] }) {
  return (
    <section data-reveal className="border-t border-line/60">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 lg:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-1 font-mono text-[11px] font-bold text-accent">
              <bdi>{copy.eyebrow}</bdi>
            </p>
            <h2 className="text-2xl font-black tracking-tight text-ink sm:text-3xl">
              {copy.title}{" "}
              <span className="text-accent">{copy.accent}</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted">{copy.summary}</p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-7">
          {copy.values.map((value, index) => (
            <div
              key={value.id}
              className="w-val"
              style={{ "--i": index } as CSSProperties}
            >
              <div className="w-val__inner">
                <span className="w-val__ring">
                  <Icon name={VALUE_ICONS[value.icon] ?? "verified"} />
                </span>
                <h3 className="text-sm font-bold leading-5 text-ink">
                  {value.label}
                </h3>
                <p className="text-[10.5px] leading-5 text-muted">
                  {value.summary}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {copy.channels.map((channel) => (
            <GlowCard key={channel.id}>
              <StageFrame
                tag={CHANNEL_TAGS[channel.id] ?? "CHANNEL"}
                art={<ChannelArt id={channel.id} />}
                stageClassName="w-stage--channel"
              >
                <h3 className="text-base font-bold leading-7 text-ink">
                  {channel.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-muted">
                  {channel.summary}
                </p>
              </StageFrame>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
