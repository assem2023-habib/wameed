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

/** روابط المشروع أو التطبيق (متجر، حزمة، موقع) في أزرار واضحة. */
export function ProjectLinks({ links }: { links?: ProjectLink[] }) {
  if (!links?.length) return null;

  return (
    <ul className="flex flex-wrap gap-2.5">
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-panel px-4 py-2 text-sm font-bold text-ink transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent"
          >
            <span dir="ltr" className="font-mono text-[10px] tracking-wider text-accent">
              {KIND_LABEL[link.kind]}
            </span>
            <span>{link.label}</span>
            <span aria-hidden="true" className="text-accent">
              ↗
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
