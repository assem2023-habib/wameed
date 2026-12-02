import { Icon } from "../ui/Icon";

export interface ConnectionCopy {
  title: string;
  note: string;
  reconnecting: string;
  retry: string;
  dismiss: string;
}

/** شريط سفلي يظهر فقط عند انقطاع الشبكة، ويختفي تلقائيًا عند عودتها. */
export function ConnectionBanner({
  copy,
  online,
  onRetry,
  onDismiss,
}: {
  copy: ConnectionCopy;
  online: boolean;
  onRetry?: () => void;
  onDismiss?: () => void;
}) {
  if (online) return null;

  return (
    <div className="fixed inset-x-0 bottom-6 z-50 mx-auto w-full max-w-2xl px-4">
      <div
        role="status"
        aria-atomic="true"
        className="flex items-center justify-between gap-3 rounded-2xl bg-panel/95 p-3 shadow-[0_0_32px_rgb(0_0_0/0.45)] ring-1 ring-line/70 backdrop-blur-xl"
      >
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-danger/15 text-danger ring-1 ring-danger/30">
            <Icon name="wifiOff" className="h-5 w-5 animate-pulse motion-reduce:animate-none" />
          </span>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-ping rounded-full bg-danger motion-reduce:animate-none" />
              <span className="truncate text-sm font-bold text-ink">{copy.title}</span>
              <bdi
                dir="ltr"
                className="hidden shrink-0 font-mono text-[10px] text-accent sm:inline"
              >
                {copy.reconnecting}
              </bdi>
            </div>
            <p className="truncate text-xs text-muted">{copy.note}</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {onRetry ? (
            <button
              type="button"
              onClick={onRetry}
              className="rounded-full bg-accent px-4 py-2 text-xs font-bold text-accent-ink transition-all hover:brightness-110 active:scale-[0.98]"
            >
              {copy.retry}
            </button>
          ) : null}

          {onDismiss ? (
            <button
              type="button"
              onClick={onDismiss}
              aria-label={copy.dismiss}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-panel-deep text-muted transition-colors hover:text-ink"
            >
              <Icon name="close" className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
