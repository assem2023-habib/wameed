import { useEffect, useRef, useState } from "react";

import type { SamaContent } from "../../content/sama/sama.types";
import { ProjectArt } from "./ProjectArt";
import { SamaButton } from "./SamaButton";

export type SamaDetail =
  | { kind: "service"; id: string }
  | { kind: "project"; id: string };

const HUES = [190, 265, 155, 215, 20, 320];

/**
 * نافذة تفاصيل واحدة للخدمات والمشاريع: حبس التركيز داخلها، Esc للإغلاق،
 * وإعادة التركيز إلى البطاقة التي فتحتها.
 */
export function SamaDetailModal({
  content,
  detail,
  onClose,
  onStartProject,
}: {
  content: SamaContent;
  detail: SamaDetail | null;
  onClose: () => void;
  onStartProject: () => void;
}) {
  const card = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);

  const serviceIndex =
    detail?.kind === "service"
      ? content.services.items.findIndex((item) => item.id === detail.id)
      : -1;
  const service = serviceIndex >= 0 ? content.services.items[serviceIndex] : null;
  const project =
    detail?.kind === "project"
      ? content.projects.items.find((item) => item.id === detail.id) ?? null
      : null;

  useEffect(() => {
    if (!detail) {
      setEntered(false);
      return;
    }

    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, [detail]);

  useEffect(() => {
    if (!detail) return;

    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const host = card.current;
    host?.focus();
    document.documentElement.classList.add("s-lock");

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !host) return;

      const focusable = Array.from(
        host.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("s-lock");
      previous?.focus();
    };
  }, [detail, onClose]);

  if (!detail || (!service && !project)) return null;

  const title = service ? service.title : project!.title;
  const type = service
    ? `${content.modal.serviceTag} · 0${serviceIndex + 1}`
    : project!.type;
  const description = service ? service.summary : project!.description;
  const hue = service ? HUES[serviceIndex] ?? 200 : project!.hue;

  return (
    <div
      className={`s-modal${entered ? " open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="sama-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={`s-m-card${service ? " s-svc" : ""}`} tabIndex={-1} ref={card}>
        <button className="s-m-close" type="button" onClick={onClose} aria-label={content.modal.close}>
          ✕
        </button>

        <div className="s-m-art">
          <ProjectArt hue={hue} />
          <span className="s-m-badge">{content.modal.defaultArt}</span>
        </div>

        <em>{type}</em>
        <h3 id="sama-modal-title">{title}</h3>
        <p>{description}</p>

        {service ? (
          <>
            <ul className="s-m-list">
              {service.points.map((point, i) => (
                <li key={point} style={{ transitionDelay: `${0.25 + i * 0.09}s` }}>
                  {point}
                </li>
              ))}
            </ul>

            <div className="s-chips s-m-chips">
              {service.chips.map((chip) => (
                <i key={chip}>{chip}</i>
              ))}
            </div>

            <p className="s-m-eg">
              <b>{content.modal.examples} </b>
              {service.example}
            </p>

            <SamaButton
              className="s-m-cta"
              label={content.modal.startProject}
              onClick={() => {
                onClose();
                onStartProject();
              }}
              icon={
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13 2 4 14h6l-1 8 9-12h-6z" />
                </svg>
              }
            />
          </>
        ) : (
          <>
            <dl>
              <div>
                <dt>{content.modal.platform}</dt>
                <dd>{project!.platform}</dd>
              </div>
              {project!.where ? (
                <div>
                  <dt>{content.modal.where}</dt>
                  <dd>{project!.where}</dd>
                </div>
              ) : null}
            </dl>

            {project!.storeLink ? (
              <SamaButton
                className="s-m-link"
                label={content.modal.openStore}
                href={project!.storeLink}
                external
                icon={
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                }
              />
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
