import type { TeamPageCopy } from "../../content/types";
import { Icon, type IconName } from "../ui/Icon";

const VALUE_ICONS: Record<string, IconName> = {
  diamond: "diamond",
  palette: "palette",
  speed: "speed",
  verified: "verified",
  wallet: "wallet",
  clock: "clock",
  shield: "shield",
};

const CHANNEL_ICONS: IconName[] = ["users", "chat", "shield"];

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

        <div className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-7">
          {copy.values.map((value) => (
            <div
              key={value.id}
              className="flex flex-col items-center gap-2 rounded-xl bg-panel p-3 text-center transition-colors hover:bg-panel-soft"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-panel-deep text-accent">
                <Icon
                  name={VALUE_ICONS[value.icon] ?? "verified"}
                  className="h-5 w-5"
                />
              </span>
              <span className="text-sm font-bold leading-5 text-ink">
                {value.label}
              </span>
              <p className="text-[11px] leading-5 text-muted">{value.summary}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 rounded-xl bg-panel-soft p-5 lg:grid-cols-3">
          {copy.channels.map((channel, index) => (
            <div key={channel.id} className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-panel text-accent">
                <Icon name={CHANNEL_ICONS[index] ?? "chat"} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-ink">{channel.title}</h3>
                <p className="mt-1 text-xs leading-6 text-muted">
                  {channel.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
