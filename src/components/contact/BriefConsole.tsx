import { useEffect, useRef } from "react";

import type { ContactPageCopy, SiteChannels } from "../../content/types";
import { Icon } from "../ui/Icon";

interface BriefLines {
  name: string;
  contact: string;
  systems: string;
  budget: string;
  timeline: string;
  interests: string;
  idea: string;
}

export function BriefConsole({
  copy,
  lines,
  copyStatus,
  onCopy,
  channelLinks,
}: {
  copy: ContactPageCopy["summaryPanel"];
  lines: BriefLines;
  copyStatus: "idle" | "copied" | "failed";
  onCopy: () => void;
  channelLinks?: Partial<Record<keyof SiteChannels, string>>;
}) {
  const consoleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (copyStatus !== "failed" || !consoleRef.current) return;

    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(consoleRef.current);
    selection?.removeAllRanges();
    selection?.addRange(range);
  }, [copyStatus]);

  const rows = [
    { label: copy.name, value: lines.name, accent: false },
    { label: copy.contact, value: lines.contact, accent: false },
    { label: copy.systems, value: lines.systems, accent: true },
    { label: copy.budget, value: lines.budget || "—", accent: false },
    { label: copy.timeline, value: lines.timeline || "—", accent: false },
    { label: copy.interests, value: lines.interests, accent: false },
  ];

  const whatsapp = channelLinks?.whatsapp;
  const telegram = channelLinks?.telegram;

  return (
    <div className="rounded-xl bg-panel-deep p-4 shadow-2xl ring-1 ring-line/70">
      <div className="flex items-center justify-between border-b border-line/60 pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-danger/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#eab308]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
          <span dir="ltr" className="ms-2 font-mono text-[10px] text-muted">
            {copy.file}
          </span>
        </div>
        <span
          dir="ltr"
          className="font-mono text-[10px] font-bold tracking-wide text-accent"
        >
          {copy.live}
        </span>
      </div>

      <div
        ref={consoleRef}
        className="mt-3 max-h-72 space-y-1.5 overflow-y-auto rounded-lg border border-line/60 bg-panel p-3 font-mono text-[11px] leading-6"
      >
        <p className="text-accent">{copy.heading}</p>
        {rows.map((row) => (
          <p key={row.label}>
            <span className="text-muted">{row.label}</span>{" "}
            <span className={row.accent ? "text-accent" : "text-ink"}>
              {row.value}
            </span>
          </p>
        ))}
        <div className="border-t border-line/50 pt-1.5">
          <span className="text-muted">{copy.idea}</span>
          <p className="mt-1 text-[11px] leading-6 text-ink">{lines.idea}</p>
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-2">
        <button
          type="button"
          onClick={onCopy}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-panel-soft px-4 py-2.5 text-xs font-bold text-ink ring-1 ring-line/70 transition-all hover:text-accent hover:ring-accent/60 active:scale-[0.99]"
        >
          <Icon name="mail" className="h-4 w-4" />
          {copy.copy}
        </button>

        <div className="grid grid-cols-2 gap-2">
          <a
            href={whatsapp ?? "#brief"}
            target="_blank"
            rel="noreferrer noopener"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-accent px-2 py-2.5 text-xs font-bold text-accent-ink shadow-[0_0_16px_var(--accent-glow)] transition-all hover:brightness-110 active:scale-[0.98]"
          >
            <Icon name="chat" className="h-4 w-4" />
            {copy.whatsapp}
          </a>
          <a
            href={telegram ?? "#brief"}
            target="_blank"
            rel="noreferrer noopener"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-panel-soft px-2 py-2.5 text-xs font-bold text-ink ring-1 ring-line/70 transition-all hover:text-accent hover:ring-accent/60 active:scale-[0.98]"
          >
            <Icon name="send" className="h-4 w-4" />
            {copy.telegram}
          </a>
        </div>

        <p
          aria-live="polite"
          className={`text-center text-[11px] ${
            copyStatus === "failed" ? "text-danger" : "text-accent"
          }`}
        >
          {copyStatus === "copied"
            ? copy.copied
            : copyStatus === "failed"
              ? copy.copyFailed
              : ""}
        </p>
      </div>
    </div>
  );
}
