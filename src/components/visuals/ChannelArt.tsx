function ChatArt() {
  return (
    <>
      <div className="w-chat">
        <div className="w-chat__msg">
          <span className="w-chat__avatar" />
          <span className="w-chat__bubble">
            <b />
            <b />
          </span>
        </div>
        <div className="w-chat__msg w-chat__msg--mine">
          <span className="w-chat__bubble">
            <b />
          </span>
        </div>
        <div className="w-chat__msg">
          <span className="w-chat__avatar" />
          <span className="w-chat__bubble w-chat__dots">
            <u />
            <u />
            <u />
          </span>
        </div>
      </div>
      <span className="w-fchip w-fchip--soft" style={{ top: 16, insetInlineStart: 16 }}>
        &lt; 15 min
      </span>
    </>
  );
}

function KanbanArt() {
  return (
    <div className="w-kb">
      <div className="w-kb__col">
        <em>DEV</em>
        <u />
        <u />
      </div>
      <div className="w-kb__col">
        <em>REVIEW</em>
        <u />
      </div>
      <div className="w-kb__col">
        <em>DONE</em>
        <u />
        <u />
      </div>
      <span className="w-kb__move" />
    </div>
  );
}

function StagingArt() {
  return (
    <>
      <div className="w-stg w-float">
        <div className="w-stg__url">
          <span>staging.your-app</span>
          <svg viewBox="0 0 24 24">
            <path d="M20 12a8 8 0 11-2.3-5.7M20 4v4h-4" />
          </svg>
        </div>
        <div className="w-stg__page">
          <div className="w-stg__banner" />
          <div className="w-stg__grid">
            <u />
            <u />
          </div>
        </div>
      </div>
      <span className="w-fchip" style={{ bottom: 18, insetInlineEnd: 16 }}>
        48h
      </span>
    </>
  );
}

export function ChannelArt({ id }: { id: string }) {
  if (id === "tasks") return <KanbanArt />;
  if (id === "preview") return <StagingArt />;
  if (id === "channel") return <GroupArt />;
  if (id === "handover") return <HandoverArt />;
  return <ChatArt />;
}

function GroupArt() {
  return (
    <div className="w-group w-float">
      <div className="w-group__head">
        # wameed-project
        <span className="w-group__avatars">
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="w-group__lines">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

function HandoverArt() {
  return (
    <>
      <div className="w-handover">
        <svg viewBox="0 0 84 84">
          <circle className="w-handover__track" cx="42" cy="42" r="30" />
          <circle className="w-handover__ring" cx="42" cy="42" r="30" />
          <text className="w-handover__label" x="42" y="47" textAnchor="middle">
            100%
          </text>
        </svg>
      </div>
      <span className="w-fchip w-fchip--soft" style={{ top: 28, insetInlineStart: 20 }}>
        Git
      </span>
      <span
        className="w-fchip w-fchip--soft"
        style={{ bottom: 18, insetInlineEnd: 20, animationDelay: "1s" }}
      >
        Servers
      </span>
    </>
  );
}
