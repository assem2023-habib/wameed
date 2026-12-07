import type { SamaNav } from "../../content/sama/sama.types";

/** نقاط الشرائح والسهمان، تظهر على الهاتف فقط وتُخفى على سطح المكتب. */
export function SamaSliderNav({
  labels,
  page,
  pages,
  onGo,
}: {
  labels: SamaNav["slider"];
  page: number;
  pages: number;
  onGo: (target: number) => void;
}) {
  if (pages < 2) return null;

  return (
    <div className="s-slider" role="group" aria-label={labels.group}>
      <button className="s-slider-arrow" type="button" aria-label={labels.prev} onClick={() => onGo(page - 1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14.5 5 8 12l6.5 7" />
        </svg>
      </button>

      <div className="s-slider-dots">
        {Array.from({ length: pages }, (_, index) => (
          <button
            key={index}
            className="s-slider-dot"
            type="button"
            aria-label={`${labels.page} ${index + 1} ${labels.of} ${pages}`}
            aria-current={page === index ? "true" : undefined}
            onClick={() => onGo(index)}
          />
        ))}
      </div>

      <button className="s-slider-arrow" type="button" aria-label={labels.next} onClick={() => onGo(page + 1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9.5 5 16 12l-6.5 7" />
        </svg>
      </button>
    </div>
  );
}
