import type { HomeValues } from "../../content/types";
import { Icon, type IconName } from "../ui/Icon";

const VALUE_ICONS: Record<string, IconName> = {
  professional: "verified",
  design: "palette",
  delivery: "speed",
  quality: "diamond",
  price: "wallet",
  "follow-up": "headset",
  ownership: "shield",
};

export function ValueStrip({ values }: { values: HomeValues }) {
  return (
    <section
      aria-labelledby="values-title"
      className="border-y border-line/60 bg-panel-deep/60 py-10"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <h2 id="values-title" className="text-sm font-bold text-accent">
              {values.title}
            </h2>
          </div>
          <p className="text-sm text-muted md:text-end">{values.summary}</p>
        </div>

        <ul className="mt-6 flex flex-wrap gap-2">
          {values.items.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-2 rounded-full bg-panel/80 py-1.5 pe-4 ps-3 ring-1 ring-line/70"
            >
              <Icon
                name={VALUE_ICONS[item.id] ?? "verified"}
                className="h-4 w-4 shrink-0 text-accent"
              />
              <span className="text-sm font-bold text-ink">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
