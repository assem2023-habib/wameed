import type { ProjectFilter } from "../../content/types";

export function ProjectFilters({
  filters,
  active,
  total,
  onSelect,
  label,
}: {
  filters: ProjectFilter[];
  active: string;
  total: number;
  onSelect: (id: string) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center gap-2 overflow-x-auto pb-2"
    >
      {filters.map((filter) => {
        const selected = filter.id === active;

        return (
          <button
            key={filter.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onSelect(filter.id)}
            className={`shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-sm transition-all ${
              selected
                ? "bg-accent font-bold text-accent-ink shadow-[0_0_12px_var(--accent-glow)]"
                : "bg-panel text-muted hover:bg-panel-soft hover:text-ink"
            }`}
          >
            {filter.label}
            {filter.count ? (
              <span dir="ltr" className="ms-1 font-mono text-xs">
                [{String(total).padStart(2, "0")}]
              </span>
            ) : null}
            {filter.latin ? (
              <span dir="ltr" className="ms-1 font-mono text-[10px] opacity-70">
                · {filter.latin}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
