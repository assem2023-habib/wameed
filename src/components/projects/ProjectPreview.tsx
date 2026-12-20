import type { ProjectImage, ProjectPreview as Preview } from "../../content/types";
import { pickImageSource, projectImageSrcSet, useSiteTheme } from "./projectImage";

export function ProjectPreview({
  preview,
  cover,
}: {
  preview: Preview;
  cover?: ProjectImage;
}) {
  const theme = useSiteTheme();

  if (preview.kind === "image") {
    const coverSrc = cover ? pickImageSource(cover.sources, theme) : null;
    const src = coverSrc ?? preview.image;
    const large = coverSrc?.replace(/-960\.webp$/, "-1440.webp");
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-line/70 bg-canvas">
        {src ? (
          <img
            src={src}
            srcSet={large ? projectImageSrcSet(large) : undefined}
            sizes="(min-width: 1024px) 560px, 92vw"
            alt={cover?.alt ?? preview.alt ?? ""}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : null}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/90 via-canvas/10 to-transparent"
        />
        <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-line/60 bg-panel/85 px-3 py-1 text-[11px] font-bold text-ink backdrop-blur">
            {preview.title}
          </span>
          <span
            dir="ltr"
            className="rounded-full bg-accent/15 px-3 py-1 font-mono text-[10px] tracking-wider text-accent backdrop-blur"
          >
            {preview.tag}
          </span>
        </div>
      </div>
    );
  }

  if (preview.kind === "radar") {
    return (
      <div className="flex aspect-video w-full flex-col justify-between overflow-hidden rounded-xl border border-line/70 bg-canvas p-4">
        <div className="flex items-center justify-between">
          <span dir="ltr" className="font-mono text-[11px] text-accent">
            {preview.title}
          </span>
          <span className="h-2 w-2 rounded-full bg-accent" />
        </div>

        <div className="relative my-3 min-h-0 flex-1 overflow-hidden rounded-lg bg-panel-soft">
          <svg
            viewBox="0 0 300 150"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="h-full w-full opacity-80"
          >
            <path
              d="M10 120 C 60 120, 80 40, 140 40 C 200 40, 220 90, 290 20"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeDasharray="4 4"
              className="text-accent"
            />
            <circle cx="10" cy="120" r="4" className="fill-muted" />
            <circle cx="140" cy="40" r="5" className="fill-tech" />
            <circle cx="290" cy="20" r="6" className="fill-accent" />
            <line
              x1="140"
              x2="140"
              y1="40"
              y2="150"
              stroke="currentColor"
              strokeWidth="1"
              className="text-line"
            />
          </svg>
          <span
            dir="ltr"
            className="absolute end-2 top-2 rounded bg-panel px-2 py-0.5 font-mono text-[10px] text-ink"
          >
            {preview.tag}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {preview.chips?.map((chip, index) => (
            <span
              key={chip}
              dir="ltr"
              className={`truncate rounded bg-panel-soft px-2 py-1 text-center font-mono text-[10px] ${
                index === 1 ? "text-tech" : "text-ink"
              }`}
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex aspect-video w-full flex-col justify-between overflow-hidden rounded-xl border border-line/70 bg-canvas p-4">
      <div className="flex items-center justify-between border-b border-line pb-2">
        <span dir="ltr" className="font-mono text-[11px] text-muted">
          {preview.title}
        </span>
        <span dir="ltr" className="font-mono text-[11px] text-accent">
          {preview.tag}
        </span>
      </div>

      <div className="my-2 flex flex-col gap-1.5 rounded bg-panel-soft p-3 font-mono text-[11px]">
        {preview.rows?.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-2">
            <span className="truncate text-ink">{row.label}</span>
            <span className={`shrink-0 ${row.accent ? "text-accent" : "text-muted"}`}>
              {row.value}
            </span>
          </div>
        ))}
        <span className="mt-1 block h-1 w-full overflow-hidden rounded bg-panel">
          <span
            className="block h-full bg-accent"
            style={{ width: `${preview.progress ?? 0}%` }}
          />
        </span>
      </div>

      {preview.code ? (
        <div className="rounded bg-panel-soft px-3 py-2">
          <code
            dir="ltr"
            className="line-clamp-2 block break-words font-mono text-[10px] leading-5 text-muted"
          >
            {preview.code}
          </code>
        </div>
      ) : null}
    </div>
  );
}
