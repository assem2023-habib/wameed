import type { ProcessPageCopy } from "../../content/types";

export function ProcessComparison({
  copy,
}: {
  copy: ProcessPageCopy["comparison"];
}) {
  return (
    <div data-reveal className="w-cmp">
      <div className="w-cmp__panel">
        <div className="w-cmp__top">
          <div>
            <h3 className="text-xl font-bold text-ink">{copy.title}</h3>
            <p className="mt-1 text-xs leading-6 text-muted">{copy.summary}</p>
          </div>
          <span className="w-cmp__tag" dir="ltr">
            {copy.tag}
          </span>
        </div>

        <div className="w-tbl" role="table" aria-label={copy.title}>
          <div className="w-tr w-tr--head" role="row">
            <div className="w-cell w-cell--criterion" role="columnheader">
              {copy.headerCriterion}
            </div>
            <div className="w-cell w-cell--usual" role="columnheader">
              {copy.headerUsual}
            </div>
            <div className="w-cell w-cell--wameed" role="columnheader">
              {copy.headerWameed}
            </div>
          </div>

          {copy.rows.map((row) => (
            <div key={row.id} className="w-tr" role="row">
              <div className="w-cell w-cell--criterion" role="rowheader">
                {row.criterion}
              </div>
              <div
                className="w-cell w-cell--usual"
                role="cell"
                data-label={copy.headerUsual}
              >
                <span className="w-mark w-mark--x" aria-hidden="true">
                  ✕
                </span>
                {row.usual}
              </div>
              <div
                className="w-cell w-cell--wameed"
                role="cell"
                data-label={copy.headerWameed}
              >
                <span className="w-mark w-mark--check" aria-hidden="true">
                  ✓
                </span>
                {row.wameed}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
