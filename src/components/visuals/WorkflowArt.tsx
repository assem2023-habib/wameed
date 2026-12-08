import type { ProcessVisual } from "../../content/types";

function ArtLabels({ start, end }: { start?: string; end?: string }) {
  return (
    <>
      {start ? (
        <span className="w-artlabel w-artlabel--start" dir="ltr">
          {start}
        </span>
      ) : null}
      {end ? (
        <span className="w-artlabel w-artlabel--end" dir="ltr">
          {end}
        </span>
      ) : null}
    </>
  );
}

function DiagramArt() {
  return (
    <>
      <svg className="w-hub" viewBox="0 0 170 90">
        <path
          className="w-hub__link"
          d="M85 45L30 18M85 45L140 18M85 45L30 72M85 45L140 72"
        />
        <rect className="w-hub__mod" x="12" y="8" width="36" height="20" rx="5" />
        <rect className="w-hub__mod" x="122" y="8" width="36" height="20" rx="5" />
        <rect className="w-hub__mod" x="12" y="62" width="36" height="20" rx="5" />
        <rect className="w-hub__mod" x="122" y="62" width="36" height="20" rx="5" />
        <circle className="w-hub__pulse" cx="85" cy="45" r="16" />
        <circle className="w-hub__core" cx="85" cy="45" r="16" />
        <text className="w-hub__label" x="85" y="49" textAnchor="middle">
          PRD
        </text>
      </svg>
      <ArtLabels start="SYS_ARCH" end="APPROVED" />
    </>
  );
}

function ScreensArt() {
  return (
    <>
      <div className="w-screens">
        <div className="w-screen">
          <i />
          <i />
          <i />
        </div>
        <div className="w-screen w-screen--on">
          <i />
          <i />
          <i />
        </div>
        <span className="w-screens__tap" />
        <div className="w-screen">
          <i />
          <i />
          <i />
        </div>
      </div>
      <ArtLabels start="FIGMA" end="120 FPS" />
    </>
  );
}

function RingCodeArt() {
  return (
    <>
      <div className="w-ring-code">
        <svg viewBox="0 0 90 90">
          <circle className="w-ring-code__track" cx="45" cy="45" r="30" />
          <circle className="w-ring-code__arc" cx="45" cy="45" r="30" />
          <circle className="w-ring-code__dash" cx="45" cy="45" r="40" />
          <text className="w-ring-code__label" x="45" y="50" textAnchor="middle">
            &lt;/&gt;
          </text>
        </svg>
      </div>
      <span className="w-fchip w-fchip--soft" style={{ top: 30, insetInlineStart: 26 }}>
        Unit ✓
      </span>
      <span
        className="w-fchip w-fchip--soft"
        style={{ bottom: 26, insetInlineEnd: 22, animationDelay: "1s" }}
      >
        Sprint
      </span>
    </>
  );
}

function RocketArt({ center }: { center?: string }) {
  return (
    <>
      <svg className="w-rocket" viewBox="0 0 80 100">
        <circle className="w-star" cx="8" cy="20" r="1.5" />
        <circle className="w-star" cx="72" cy="30" r="1.5" />
        <circle className="w-star" cx="14" cy="78" r="1.5" />
        <g className="w-rocket__body">
          <path className="w-rocket__flame" d="M33 66Q40 96 47 66Z" />
          <path className="w-rocket__flame w-rocket__flame--inner" d="M36 66Q40 84 44 66Z" />
          <path className="w-rocket__hull" d="M40 4C55 20 57 46 53 66H27C23 46 25 20 40 4Z" />
          <path className="w-rocket__fin" d="M27 52L12 72l15-5zM53 52l15 20-15-5z" />
          <circle className="w-rocket__window" cx="40" cy="32" r="7" />
        </g>
      </svg>
      <span className="w-fchip" style={{ bottom: 18, insetInlineStart: 28 }}>
        {center ?? "LIVE"}
      </span>
    </>
  );
}

export function WorkflowArt({ visual }: { visual: ProcessVisual }) {
  if (visual.kind === "diagram") return <DiagramArt />;
  if (visual.kind === "figma") return <ScreensArt />;
  if (visual.kind === "terminal") return <RingCodeArt />;

  return <RocketArt center={visual.center} />;
}
