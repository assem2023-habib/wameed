import { useEffect, useState } from "react";

import type { SamaContent, SamaProject } from "../../content/sama/sama.types";
import type { ProjectImage, ProjectLink } from "../../content/types";
import {
  pickImageSource,
  projectThumbSrc,
  useSiteTheme,
} from "../projects/projectImage";
import { ProjectArt } from "./ProjectArt";
import { SamaButton } from "./SamaButton";

/**
 * جسم نافذة المشروع في بورتفوليو ساما: الغلاف الحقيقي، الروابط،
 * وتبويبات التطبيقات مع معرض صور وعارض مكبّر.
 */
export function SamaProjectMedia({
  project,
  content,
}: {
  project: SamaProject;
  content: SamaContent;
}) {
  const theme = useSiteTheme();
  const [appIndex, setAppIndex] = useState(0);
  const [shot, setShot] = useState<{ images: ProjectImage[]; index: number } | null>(null);

  useEffect(() => {
    setAppIndex(0);
    setShot(null);
  }, [project.id]);

  useEffect(() => {
    if (!shot) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        // إغلاق العارض المكبّر وحده، دون إغلاق نافذة المشروع خلفه.
        event.stopImmediatePropagation();
        setShot(null);
      }
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        event.stopImmediatePropagation();
        const delta = event.key === "ArrowRight" ? 1 : -1;
        setShot((current) =>
          current
            ? { ...current, index: (current.index + delta + current.images.length) % current.images.length }
            : current,
        );
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [shot]);

  const coverSrc = project.cover ? pickImageSource(project.cover.sources, theme) : null;
  const apps = project.apps ?? [];
  const app = apps[appIndex] ?? null;
  const linkHrefs = new Set([
    ...(project.links ?? []).map((link) => link.href),
    ...apps.flatMap((item) => (item.links ?? []).map((link) => link.href)),
  ]);
  const projectLinks: ProjectLink[] = [
    ...(project.storeLink && !linkHrefs.has(project.storeLink)
      ? [{ id: "store", kind: "google-play" as const, label: content.modal.openStore, href: project.storeLink }]
      : []),
    ...(project.links ?? []),
  ];
  const galleryImages = app ? app.gallery ?? [] : project.gallery ?? [];
  const activeLinks = app ? app.links ?? [] : [];
  const visibleShots = (images: ProjectImage[]) =>
    images.flatMap((image) => {
      const src = pickImageSource(image.sources, theme);
      return src ? [{ image, src }] : [];
    });

  const lightboxShots = shot ? visibleShots(shot.images) : [];
  const lightboxActive = shot ? lightboxShots[shot.index] ?? null : null;
  const stepShot = (delta: number) =>
    setShot((current) =>
      current
        ? {
            ...current,
            index: (current.index + delta + current.images.length) % current.images.length,
          }
        : current,
    );

  return (
    <>
      <div className="s-m-art">
        {coverSrc && project.cover ? (
          <img src={coverSrc} alt={project.cover.alt} className="s-m-cover" />
        ) : (
          <>
            <ProjectArt hue={project.hue} />
            <span className="s-m-badge">{content.modal.defaultArt}</span>
          </>
        )}
      </div>

      <em>{project.type}</em>
      <h3 id="sama-modal-title">{project.title}</h3>
      <p>{project.description}</p>

      <dl>
        <div>
          <dt>{content.modal.platform}</dt>
          <dd>{project.platform}</dd>
        </div>
        {project.where ? (
          <div>
            <dt>{content.modal.where}</dt>
            <dd>{project.where}</dd>
          </div>
        ) : null}
      </dl>

      {projectLinks.length ? (
        <div className="s-m-links">
          {projectLinks.map((link) => (
            <SamaButton
              key={link.id}
              className="s-m-link"
              label={link.label}
              href={link.href}
              external
              icon={
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              }
            />
          ))}
        </div>
      ) : null}

      {apps.length ? (
        <div className="s-m-apps">
          <div className="s-m-tabs" role="group" aria-label={content.modal.apps}>
            {apps.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className="s-m-tab"
                aria-pressed={index === appIndex}
                onClick={() => setAppIndex(index)}
              >
                {item.name}
              </button>
            ))}
          </div>
          {app?.summary ? <p className="s-m-app-summary">{app.summary}</p> : null}
          {activeLinks.length ? (
            <div className="s-m-links">
              {activeLinks.map((link) => (
                <SamaButton
                  key={link.id}
                  className="s-m-link"
                  label={link.label}
                  href={link.href}
                  external
                  icon={
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  }
                />
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      {galleryImages.length ? (
        <div className="s-m-gallery">
          <span className="s-m-gallery-label">{content.modal.gallery}</span>
          <div className="s-m-gal">
            {galleryImages.map((image, index) => {
              const src = pickImageSource(image.sources, theme);
              if (!src) return null;
              return (
                <button
                  key={image.id}
                  type="button"
                  className="s-m-shot"
                  aria-label={`${content.modal.viewImage}: ${image.alt}`}
                  onClick={() => setShot({ images: galleryImages, index })}
                >
                  <img src={projectThumbSrc(src)} alt={image.alt} loading="lazy" decoding="async" />
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {shot && lightboxActive ? (
        <div
          className="s-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={content.modal.viewImage}
          onClick={(event) => {
            if (event.target === event.currentTarget) setShot(null);
          }}
        >
          <button
            type="button"
            className="s-lightbox-close"
            aria-label={content.modal.close}
            onClick={() => setShot(null)}
          >
            ✕
          </button>
          {lightboxShots.length > 1 ? (
            <button
              type="button"
              className="s-lightbox-arrow prev"
              aria-label={content.modal.prevImage}
              onClick={() => stepShot(-1)}
            >
              ‹
            </button>
          ) : null}
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={lightboxActive.src} alt={lightboxActive.image.alt} />
            <figcaption>{lightboxActive.image.alt}</figcaption>
          </figure>
          {lightboxShots.length > 1 ? (
            <button
              type="button"
              className="s-lightbox-arrow next"
              aria-label={content.modal.nextImage}
              onClick={() => stepShot(1)}
            >
              ›
            </button>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
