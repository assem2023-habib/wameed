import { CodeArt } from "./ProcessArt";

function ShieldArt() {
  const shield = "M40 4L72 17v26c0 22-14 38-32 45C22 81 8 65 8 43V17z";

  return (
    <>
      <div className="w-shield w-float">
        <svg viewBox="0 0 80 92">
          <defs>
            <clipPath id="w-shield-clip">
              <path d={shield} />
            </clipPath>
          </defs>
          <path className="w-shield__body" d={shield} />
          <g clipPath="url(#w-shield-clip)">
            <rect className="w-shield__scan" x="8" y="0" width="64" height="3" rx="1.5" />
          </g>
          <path className="w-shield__lock" d="M32 40v-6a8 8 0 0116 0v6" />
          <rect className="w-shield__lock-body" x="28" y="40" width="24" height="18" rx="4" />
        </svg>
      </div>
      <span className="w-fchip w-fchip--soft" style={{ top: 58, insetInlineStart: 18 }}>
        XSS
      </span>
      <span
        className="w-fchip w-fchip--soft"
        style={{ bottom: 30, insetInlineEnd: 16, animationDelay: "1.2s" }}
      >
        CSRF
      </span>
    </>
  );
}

function GaugeArt() {
  return (
    <>
      <div className="w-gauge">
        <svg viewBox="0 0 140 80">
          <path className="w-gauge__track" d="M26 66A44 44 0 0 1 114 66" />
          <path className="w-gauge__fill" d="M26 66A44 44 0 0 1 114 66" />
          <line className="w-gauge__needle" x1="70" y1="66" x2="70" y2="34" />
          <circle className="w-gauge__hub" cx="70" cy="66" r="5" />
        </svg>
      </div>
      <span className="w-fchip w-fchip--soft" style={{ bottom: 26, insetInlineStart: 18 }}>
        LOAD TEST
      </span>
    </>
  );
}

function MonitorArt() {
  return (
    <>
      <div className="w-mon w-float">
        <div className="w-mon__head">
          <span className="w-mon__dot" />
          <span className="w-mon__bar" />
          <span className="w-mon__state">ONLINE</span>
        </div>
        <svg className="w-mon__ecg" viewBox="0 0 140 40" preserveAspectRatio="none">
          <path d="M0 22H28L34 22L40 6L48 36L55 14L60 22H92L98 22L104 6L112 36L119 14L124 22H140" />
        </svg>
        <div className="w-mon__legend">
          <span />
          <span />
          <span />
        </div>
      </div>
      <span
        className="w-fchip w-fchip--soft"
        style={{ bottom: 26, insetInlineEnd: 18, animationDelay: "0.8s" }}
      >
        MONITOR
      </span>
    </>
  );
}

export function PillarArt({ id }: { id: string }) {
  if (id === "security") return <ShieldArt />;
  if (id === "performance") return <GaugeArt />;
  if (id === "support") return <MonitorArt />;

  return (
    <>
      <CodeArt wide />
      <span className="w-fchip w-fchip--soft" style={{ bottom: 30, insetInlineStart: 18 }}>
        SOLID
      </span>
      <span
        className="w-fchip w-fchip--soft"
        style={{ top: 58, insetInlineEnd: 16, animationDelay: "1s" }}
      >
        Git
      </span>
    </>
  );
}
