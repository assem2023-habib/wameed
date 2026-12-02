import type { ReactNode } from "react";

import { Icon, type IconName } from "../ui/Icon";

export type NoticeVariant = "success" | "warning" | "error" | "info";

const TONE: Record<
  NoticeVariant,
  { icon: IconName; badge: string; label: string; bar: string }
> = {
  success: {
    icon: "check",
    badge: "bg-accent text-accent-ink shadow-[0_0_12px_var(--accent-glow)]",
    label: "text-accent",
    bar: "bg-accent",
  },
  warning: {
    icon: "alert",
    badge: "bg-panel-soft text-tech ring-1 ring-tech/40",
    label: "text-tech",
    bar: "bg-tech",
  },
  error: {
    icon: "alert",
    badge: "bg-danger/15 text-danger ring-1 ring-danger/40",
    label: "text-danger",
    bar: "bg-danger",
  },
  info: {
    icon: "hub",
    badge: "bg-panel-soft text-accent ring-1 ring-accent/30",
    label: "text-accent",
    bar: "bg-accent",
  },
};

export function Notice({
  variant,
  label,
  title,
  body,
  time,
  progress,
  onDismiss,
  dismissLabel,
  action,
  className = "",
}: {
  variant: NoticeVariant;
  label?: string;
  title: string;
  body?: string;
  time?: string;
  /** شريط النفاد الزمني؛ يظهر فقط عند تمرير قيمة. */
  progress?: number;
  onDismiss?: () => void;
  dismissLabel?: string;
  action?: ReactNode;
  className?: string;
}) {
  const tone = TONE[variant];
  const urgent = variant === "error";

  return (
    <div
      role={urgent ? "alert" : "status"}
      aria-atomic="true"
      className={`relative overflow-hidden rounded-xl bg-panel p-4 shadow-[0_8px_32px_rgb(0_0_0/0.35)] ring-1 ring-line/70 ${className}`}
    >
      <div className="flex items-start gap-3">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${tone.badge}`}
        >
          <Icon name={tone.icon} className="h-5 w-5" />
        </span>

        <div className="min-w-0 flex-1">
          {label || time ? (
            <div className="flex items-start justify-between gap-3">
              {label ? (
                <span className={`text-[11px] font-bold ${tone.label}`}>{label}</span>
              ) : (
                <span />
              )}
              {time ? (
                <span className="shrink-0 font-mono text-[10px] text-muted">{time}</span>
              ) : null}
            </div>
          ) : null}

          <p className={`text-sm font-bold text-ink ${label ? "mt-1" : ""}`}>{title}</p>
          {body ? <p className="mt-1 text-xs leading-6 text-muted">{body}</p> : null}
        </div>

        {onDismiss ? (
          <button
            type="button"
            onClick={onDismiss}
            aria-label={dismissLabel}
            className="-m-1 shrink-0 rounded-full p-1 text-muted transition-colors hover:text-ink"
          >
            <Icon name="close" className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {action ? <div className="mt-3 flex justify-end">{action}</div> : null}

      {typeof progress === "number" ? (
        <div aria-hidden="true" className="mt-3 h-1 w-full overflow-hidden rounded-full bg-panel-deep">
          <div
            className={`h-full rounded-full ${tone.bar}`}
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        </div>
      ) : null}
    </div>
  );
}
