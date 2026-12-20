import { useEffect, useRef, useState } from "react";

import type { ProjectImage } from "../../content/types";
import { pickImageSource, projectImageSrcSet, useSiteTheme } from "./projectImage";

export interface GalleryCopy {
  viewImage: string;
  closeImage: string;
  prevImage: string;
  nextImage: string;
}

/** شبكة صور المشروع مع عارض مكبّر يدعم لوحة المفاتيح ويعيد التركيز إلى الصورة. */
export function ProjectGallery({
  images,
  copy,
}: {
  images: ProjectImage[];
  copy: GalleryCopy;
}) {
  const theme = useSiteTheme();
  const visible = images.flatMap((image) => {
    const src = pickImageSource(image.sources, theme);
    return src ? [{ image, src }] : [];
  });
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const close = () => setOpenIndex(null);
  const step = (delta: number) =>
    setOpenIndex((current) =>
      current === null ? current : (current + delta + visible.length) % visible.length,
    );

  useEffect(() => {
    if (openIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpenIndex(null);
      } else if (event.key === "ArrowRight") {
        setOpenIndex((current) => (current === null ? current : (current + 1) % visible.length));
      } else if (event.key === "ArrowLeft") {
        setOpenIndex((current) =>
          current === null ? current : (current - 1 + visible.length) % visible.length,
        );
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      openerRef.current?.focus();
    };
  }, [openIndex, visible.length]);

  if (!visible.length) return null;
  const active = openIndex !== null ? visible[openIndex] : null;

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {visible.map(({ image, src }, index) => (
          <li key={image.id} className="flex flex-col gap-2">
            <button
              type="button"
              onClick={(event) => {
                openerRef.current = event.currentTarget;
                setOpenIndex(index);
              }}
              aria-label={`${copy.viewImage}: ${image.alt}`}
              className="group relative block aspect-video w-full overflow-hidden rounded-lg border border-line bg-panel-deep transition-colors hover:border-accent/70"
            >
              <img
                src={src}
                srcSet={projectImageSrcSet(src)}
                sizes="(min-width: 1024px) 290px, (min-width: 640px) 32vw, 48vw"
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
            {image.caption ? (
              <p className="text-xs leading-6 text-muted">{image.caption}</p>
            ) : null}
          </li>
        ))}
      </ul>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={copy.viewImage}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-canvas/90 p-4 backdrop-blur-sm sm:p-10"
        >
          <figure className="flex max-h-full max-w-6xl flex-col items-center gap-3">
            <img
              src={active.src}
              alt={active.image.alt}
              className="max-h-[78vh] w-auto max-w-full rounded-xl border border-line object-contain shadow-[0_18px_60px_rgba(0,0,0,0.5)]"
            />
            <figcaption className="max-w-3xl text-center text-sm leading-7 text-ink">
              {active.image.caption ?? active.image.alt}
            </figcaption>
          </figure>

          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label={copy.closeImage}
            className="absolute end-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-panel text-lg text-ink transition-colors hover:border-accent hover:text-accent"
          >
            ✕
          </button>

          {visible.length > 1 ? (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={copy.prevImage}
                className="absolute start-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-panel text-xl text-ink transition-colors hover:border-accent hover:text-accent sm:start-6"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={copy.nextImage}
                className="absolute end-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-panel text-xl text-ink transition-colors hover:border-accent hover:text-accent sm:end-6"
              >
                ›
              </button>
            </>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
