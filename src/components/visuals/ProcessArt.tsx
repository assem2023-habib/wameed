function RequirementsArt() {
  return (
    <>
      <div className="w-req w-float">
        {[0, 1, 2].map((row) => (
          <div className="w-req__row" key={row}>
            <span className="w-req__box" />
            <span className="w-req__line" />
          </div>
        ))}
      </div>
      <div className="w-mag">
        <svg viewBox="0 0 24 24">
          <circle cx="10" cy="10" r="6.5" />
          <path d="M15 15l5.5 5.5" />
        </svg>
      </div>
    </>
  );
}

function DesignArt() {
  return (
    <div className="w-design">
      <div className="w-design__sel">
        <i />
        <i />
        <i />
        <i />
      </div>
      <span className="w-design__shape w-design__shape--a" />
      <span className="w-design__shape w-design__shape--b" />
      <div className="w-design__sw">
        <i />
        <i />
        <i />
      </div>
      <div className="w-design__cursor">
        <svg viewBox="0 0 24 24">
          <path d="M4 2l16 9-7 2-3 7z" />
        </svg>
      </div>
    </div>
  );
}

export function CodeArt({ wide = false }: { wide?: boolean }) {
  return (
    <div className={`w-code ${wide ? "w-code--wide" : ""} w-float`}>
      <div className="w-code__bar">
        <i />
        <i />
        <i />
      </div>
      <div className="w-code__lines">
        <span className="w-code__line" />
        <span className="w-code__line" />
        <span className="w-code__line" />
        <span className="w-code__line" />
      </div>
    </div>
  );
}

function LaunchArt() {
  return (
    <>
      <div className="w-live">
        <svg viewBox="0 0 80 80">
          <circle className="w-live__bg" cx="40" cy="40" r="34" />
          <circle className="w-live__fg" cx="40" cy="40" r="34" />
          <path className="w-live__ck" d="M26 41l10 10 18-21" />
        </svg>
      </div>
      <span className="w-live-badge">LIVE</span>
    </>
  );
}

export function ProcessArt({ step }: { step: string }) {
  if (step === "design") return <DesignArt />;
  if (step === "build" || step === "development") return <CodeArt />;
  if (step === "launch") return <LaunchArt />;
  return <RequirementsArt />;
}
