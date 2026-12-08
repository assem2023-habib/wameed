export function WebArt() {
  return (
    <>
      <div className="w-browser w-float">
        <div className="w-browser__bar">
          <i />
          <i />
          <i />
          <b />
        </div>
        <div className="w-browser__page">
          <div className="w-browser__hero" />
          <div className="w-browser__cols">
            <span />
            <span />
            <span />
          </div>
          <span className="w-browser__line" />
          <span className="w-browser__line w-browser__line--short" />
        </div>
      </div>
      <span className="w-fchip w-fchip--soft" style={{ top: 52, insetInlineStart: 24 }}>
        &lt;/&gt;
      </span>
    </>
  );
}

export function MobileArt() {
  return (
    <>
      <span className="w-orbit" />
      <div className="w-phone w-float">
        <div className="w-phone__screen">
          <span className="w-phone__row w-phone__row--hero" />
          <span className="w-phone__row" />
          <span className="w-phone__row" />
          <span className="w-phone__row" />
          <span className="w-phone__nav">
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
      <span className="w-fchip" style={{ top: 54, insetInlineEnd: 28 }}>
        iOS
      </span>
      <span
        className="w-fchip"
        style={{ top: 112, insetInlineStart: 26, animationDelay: "1s" }}
      >
        Android
      </span>
    </>
  );
}
