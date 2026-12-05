import type { ProcessPageCopy } from "../../content/types";
import { Icon } from "../ui/Icon";

export function ProcessComparison({
  copy,
}: {
  copy: ProcessPageCopy["comparison"];
}) {
  return (
    <div data-reveal className="rounded-3xl bg-panel p-5 shadow-xl lg:p-9">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-xl font-bold text-ink">{copy.title}</h3>
          <p className="mt-1 text-xs leading-6 text-muted">{copy.summary}</p>
        </div>
        <span
          dir="ltr"
          className="self-start rounded-full bg-accent/15 px-4 py-1.5 font-mono text-[10px] font-bold text-accent md:self-auto"
        >
          {copy.tag}
        </span>
      </div>

      <div className="-mx-5 mt-6 overflow-x-auto px-5 lg:-mx-9 lg:px-9">
        <table className="w-full min-w-[34rem] text-start">
          <thead>
            <tr className="bg-panel-deep text-[11px] text-muted">
              <th scope="col" className="rounded-s-full px-4 py-3 text-start font-normal">
                {copy.headerCriterion}
              </th>
              <th scope="col" className="px-4 py-3 text-start font-normal text-danger">
                {copy.headerUsual}
              </th>
              <th scope="col" className="rounded-e-full px-4 py-3 text-start font-bold text-accent">
                {copy.headerWameed}
              </th>
            </tr>
          </thead>
          <tbody>
            {copy.rows.map((row) => (
              <tr
                key={row.id}
                className="border-b border-line/50 transition-colors last:border-0 hover:bg-panel-soft/60"
              >
                <th
                  scope="row"
                  className="px-4 py-4 text-start text-sm font-bold text-ink"
                >
                  {row.criterion}
                </th>
                <td className="px-4 py-4 text-xs leading-6 text-muted">{row.usual}</td>
                <td className="px-4 py-4 text-xs leading-6">
                  <span className="flex items-start gap-2 font-bold text-accent">
                    <Icon name="check" className="mt-1 h-3.5 w-3.5 shrink-0" />
                    {row.wameed}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
