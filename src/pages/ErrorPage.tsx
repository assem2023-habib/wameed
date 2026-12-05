import { FractureMark } from "../components/feedback/FractureMark";
import { Icon } from "../components/ui/Icon";
import type { SiteContent } from "../content/types";
import { localizeUrl } from "../routes/locale";

const PRIMARY =
  "inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-ink shadow-[0_0_16px_var(--accent-glow)] transition-all hover:shadow-[0_0_24px_var(--accent-glow)] hover:brightness-110 active:scale-[0.98]";
const SECONDARY =
  "inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-bold text-ink transition-colors hover:border-accent/60 hover:text-accent";

/** واجهة 404 و500؛ تعمل بلا JavaScript داخل التطبيق وروابطها مباشرة. */
export function ErrorPage({
  kind,
  content,
}: {
  kind: "notFound" | "internalError";
  content: SiteContent;
}) {
  const copy = content.pages.states;
  const missing = kind === "notFound";
  const page = missing ? copy.notFound : copy.internalError;

  return (
    <section
      data-reveal-group
      className="relative mx-auto flex w-full max-w-3xl flex-col items-center px-6 pb-24 pt-32 text-center lg:pt-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-1/2 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-accent/10 blur-[90px]"
      />

      <div data-reveal className="relative h-36 w-36">
        {missing ? (
          <FractureMark />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-full border border-dashed border-danger/40 bg-danger/5 text-danger">
            <Icon name="server" className="h-12 w-12" />
          </div>
        )}
        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-danger px-3 py-0.5 font-mono text-[10px] font-bold text-[#091026]">
          {page.code}
        </span>
      </div>

      <bdi
        data-reveal
        dir="ltr"
        className="mt-7 font-mono text-[10px] tracking-[0.2em] text-accent"
      >
        {page.eyebrow}
      </bdi>
      <h1
        data-reveal
        className="mt-2 text-3xl font-black leading-tight tracking-tight text-ink sm:text-4xl"
      >
        {page.title}
      </h1>
      <p data-reveal className="mt-3 max-w-md text-sm leading-8 text-muted">
        {page.body}
      </p>

      <div data-reveal className="mt-7 flex flex-wrap items-center justify-center gap-3">
        {missing ? (
          <a href={localizeUrl("/", content.locale)} className={PRIMARY}>
            {page.action}
            <Icon name="arrow" className="h-4 w-4 rtl:rotate-180" />
          </a>
        ) : (
          <button type="button" onClick={() => window.location.reload()} className={PRIMARY}>
            <Icon name="refresh" className="h-4 w-4" />
            {page.action}
          </button>
        )}

        <a
          href={localizeUrl(missing ? "/projects/" : "/", content.locale)}
          className={SECONDARY}
        >
          {page.secondary}
        </a>
      </div>
    </section>
  );
}
