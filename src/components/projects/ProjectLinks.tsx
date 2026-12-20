import type { ProjectLink } from "../../content/types";

const KIND_LABEL: Record<ProjectLink["kind"], string> = {
  website: "WEB",
  "google-play": "GOOGLE PLAY",
  "app-store": "APP STORE",
  download: "DOWNLOAD",
  repository: "SOURCE",
  demo: "DEMO",
  other: "LINK",
};

/** روابط المشروع أو التطبيق (متجر، حزمة، موقع) في بطاقات واضحة. */
export function ProjectLinks({ links }: { links?: ProjectLink[] }) {
  if (!links?.length) return null;

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-2xl border border-line/70 bg-panel/60 px-5 py-4 transition-colors hover:border-accent/60 hover:bg-accent/5"
          >
            <span className="flex flex-col gap-1">
              <span dir="ltr" className="font-mono text-[10px] tracking-wider text-accent">
                {KIND_LABEL[link.kind]}
              </span>
              <span className="text-sm font-bold text-ink transition-colors group-hover:text-accent">
                {link.label}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"
            >
              ↗
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
