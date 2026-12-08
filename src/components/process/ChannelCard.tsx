import type { ProcessChannel } from "../../content/types";
import { Icon, type IconName } from "../ui/Icon";
import { ChannelArt } from "../visuals/ChannelArt";
import { GlowCard, StageFrame } from "../visuals/StageFrame";

const CHANNEL_ICONS: Record<string, IconName> = {
  chat: "chat",
  grid: "grid",
  terminal: "terminal",
};

const CHANNEL_TAGS: Record<string, string> = {
  room: "WAR ROOM",
  tasks: "TASKS",
  preview: "STAGING",
};

export function ChannelCard({ channel }: { channel: ProcessChannel }) {
  return (
    <GlowCard data-reveal>
      <StageFrame
        tag={CHANNEL_TAGS[channel.id] ?? "CHANNEL"}
        icon={CHANNEL_ICONS[channel.icon] ?? "chat"}
        art={<ChannelArt id={channel.id} />}
        stageClassName="w-stage--channel"
      >
        <h3 className="text-base font-bold leading-7 text-ink">
          {channel.title}
        </h3>
        <p className="mt-2 text-xs leading-6 text-muted">{channel.summary}</p>
        <div className="w-foot">
          <span>{channel.footer}</span>
          <Icon
            name={channel.footerIcon as IconName}
            className="h-4 w-4 shrink-0"
          />
        </div>
      </StageFrame>
    </GlowCard>
  );
}
