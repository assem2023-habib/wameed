import type { SiteChannels } from "../../content/types";
import { Icon, type IconName } from "../ui/Icon";

const KEYS = ["whatsapp", "telegram", "email", "github"] as const;

const ICONS: Record<(typeof KEYS)[number], IconName> = {
  whatsapp: "chat",
  telegram: "send",
  email: "mail",
  github: "code",
};

export function ChannelList({
  labels,
  links,
}: {
  labels: SiteChannels;
  links?: Partial<Record<keyof SiteChannels, string>>;
}) {
  return (
    <ul className="space-y-2">
      {KEYS.map((key) => {
        const href = links?.[key];

        const content = (
          <>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-panel-deep text-accent ring-1 ring-line/60">
              <Icon name={ICONS[key]} className="h-5 w-5" />
            </span>
            <span className="flex-1 text-start text-sm font-bold text-ink">
              {labels[key]}
            </span>
            {href ? (
              <Icon
                name="arrow"
                className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-x-1 group-hover:text-accent motion-reduce:transform-none"
              />
            ) : null}
          </>
        );

        const shell =
          "flex items-center gap-3 rounded-xl bg-panel px-4 py-3 ring-1 ring-line/70";

        return (
          <li key={key}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group ${shell} transition-shadow hover:shadow-[0_0_20px_var(--accent-soft)]`}
              >
                {content}
              </a>
            ) : (
              <div className={shell}>{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
