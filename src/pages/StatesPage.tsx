import { useState } from "react";

import { ConnectionBanner } from "../components/feedback/ConnectionBanner";
import { FractureMark } from "../components/feedback/FractureMark";
import { Notice, type NoticeVariant } from "../components/feedback/Notice";
import { SkeletonCard, SkeletonPipeline, SkeletonStats } from "../components/feedback/Skeleton";
import { Icon, type IconName } from "../components/ui/Icon";
import type { SiteContent } from "../content/types";
import { localizeUrl } from "../routes/locale";

const CHIP =
  "inline-flex items-center gap-1.5 rounded-full bg-panel-deep px-3 py-1.5 text-[11px] text-ink ring-1 ring-line/60 transition-colors hover:text-accent hover:ring-accent/40";
const PRIMARY =
  "inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-2 text-xs font-bold text-accent-ink shadow-[0_0_16px_var(--accent-glow)] transition-all hover:shadow-[0_0_24px_var(--accent-glow)] hover:brightness-110 active:scale-[0.98]";
const SECONDARY =
  "inline-flex items-center justify-center gap-2 rounded-full bg-panel-deep px-4 py-2 text-xs font-bold text-ink ring-1 ring-line/60 transition-colors hover:text-accent hover:ring-accent/40";

type LiveNotice = {
  key: number;
  variant: NoticeVariant;
  title?: string;
};

/** شاشة مرجعية للمطوّرين: هياكل التحميل والأخطاء والإشعارات. غير مرتبطة بالتنقل. */
export function StatesPage({ content }: { content: SiteContent }) {
  const copy = content.pages.states;
  const skeleton = copy.skeleton;
  const fallback = copy.fallbacks;
  const pipeline = skeleton.pipeline;

  const [skeletonView, setSkeletonView] = useState(true);
  const [offline, setOffline] = useState(false);
  const [live, setLive] = useState<LiveNotice[]>([]);
  const [nextKey, setNextKey] = useState(1);

  const pushNotice = (variant: NoticeVariant, title?: string) => {
    setLive((items) => [...items, { key: nextKey, variant, title }]);
    setNextKey((key) => key + 1);
  };

  const noticeCopy = (variant: NoticeVariant) =>
    copy.notices.items.find((item) => item.id === variant) ?? copy.notices.items[0];

  const tabClass = (active: boolean) =>
    `rounded-full px-4 py-1.5 text-[11px] font-bold transition-all ${
      active ? "bg-accent text-accent-ink" : "text-muted hover:text-accent"
    }`;

  return (
    <>
      <div className="sticky top-20 z-40 w-full border-y border-line/60 bg-panel/90 px-4 py-3 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 animate-pulse rounded-full bg-accent shadow-[0_0_10px_var(--accent-glow)]" />
            <span className="text-sm font-bold text-ink">{copy.telemetryBar}</span>
            <bdi
              dir="ltr"
              className="rounded-full bg-panel-deep px-2 py-0.5 font-mono text-[10px] text-accent"
            >
              {copy.build}
            </bdi>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => setSkeletonView((value) => !value)} className={CHIP}>
              <Icon name="refresh" className="h-3.5 w-3.5" />
              {copy.skeletonToggle}
            </button>

            {(["success", "warning", "error"] as const).map((variant) => (
              <button key={variant} type="button" onClick={() => pushNotice(variant)} className={CHIP}>
                {copy.variants.find((item) => item.id === variant)?.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setOffline(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-[11px] font-bold text-accent-ink transition-all hover:brightness-110 active:scale-[0.98]"
            >
              <Icon name="wifiOff" className="h-3.5 w-3.5" />
              {copy.offlineToggle}
            </button>
          </div>
        </div>
      </div>

      <div className="pointer-events-none fixed top-44 end-4 z-50 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-3 sm:w-96">
        {live.map((item) => {
          const message = noticeCopy(item.variant);
          return (
            <div key={item.key} className="pointer-events-auto">
              <Notice
                variant={item.variant}
                label={message.label}
                title={item.title ?? message.title}
                body={message.body}
                time={message.time}
                dismissLabel={copy.dismiss}
                onDismiss={() => setLive((items) => items.filter((entry) => entry.key !== item.key))}
              />
            </div>
          );
        })}
      </div>

      <section className="relative mx-auto w-full max-w-7xl px-6 pb-14 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/60 pb-3">
          <div className="flex items-center gap-3">
            <bdi
              dir="ltr"
              className="rounded-full bg-panel-soft px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-accent"
            >
              {copy.designTag}
            </bdi>
            <bdi dir="ltr" className="font-mono text-[10px] text-muted">
              {copy.systemFile}
            </bdi>
          </div>
          <div className="hidden items-center gap-3 font-mono text-[10px] text-muted sm:flex">
            <bdi dir="ltr">{copy.latency}</bdi>
            <span aria-hidden="true">•</span>
            <bdi dir="ltr">{copy.load}</bdi>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-sm text-accent">{copy.eyebrow}</p>
            <h1
              data-reveal
              className="mt-2 text-3xl font-black leading-tight tracking-tight text-ink sm:text-4xl"
            >
              {copy.title}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-8 text-muted">{copy.summary}</p>
          </div>

          <div className="lg:col-span-4">
            <div className="flex items-center justify-around rounded-2xl bg-panel p-5 shadow-xl ring-1 ring-line/70">
              {copy.metrics.map((metric, index) => (
                <div key={metric.id} className="flex items-center gap-5">
                  {index > 0 ? <span aria-hidden="true" className="h-10 w-px bg-line" /> : null}
                  <div className="text-center">
                    <bdi dir="ltr" className="block font-mono text-2xl font-black text-accent">
                      {metric.value}
                    </bdi>
                    <span className="mt-1 block text-[11px] text-muted">{metric.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full bg-panel-soft/40 py-14">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 animate-ping rounded-full bg-accent motion-reduce:animate-none" />
                <bdi dir="ltr" className="font-mono text-[10px] uppercase tracking-wider text-accent">
                  {skeleton.eyebrow}
                </bdi>
              </div>
              <h2 data-reveal className="mt-2 text-2xl font-black text-ink">
                {skeleton.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">{skeleton.summary}</p>
            </div>

            <div className="flex self-start rounded-full bg-panel-deep p-1 ring-1 ring-line/60">
              <button
                type="button"
                aria-pressed={skeletonView}
                onClick={() => setSkeletonView(true)}
                className={tabClass(skeletonView)}
              >
                {skeleton.skeletonTab}
              </button>
              <button
                type="button"
                aria-pressed={!skeletonView}
                onClick={() => setSkeletonView(false)}
                className={tabClass(!skeletonView)}
              >
                {skeleton.renderedTab}
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl bg-panel p-6 ring-1 ring-line/70 lg:col-span-7">
              {skeletonView ? (
                <SkeletonCard />
              ) : (
                <article className="flex flex-col gap-4">
                  <header className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-ink shadow-[0_0_12px_var(--accent-glow)]">
                        <Icon name="terminal" className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-ink">{skeleton.card.title}</h3>
                        <bdi dir="ltr" className="font-mono text-[10px] text-accent">
                          {skeleton.card.tag}
                        </bdi>
                      </div>
                    </div>
                    <span className="rounded-full bg-panel-deep px-3 py-1 text-[11px] text-tech">
                      {skeleton.card.status}
                    </span>
                  </header>

                  <div className="relative h-56 overflow-hidden rounded-2xl bg-canvas ring-1 ring-line/50">
                    <svg viewBox="0 0 400 180" fill="none" className="h-full w-full p-4 opacity-90">
                      <path
                        d="M10 140 Q 90 20, 200 80 T 390 40"
                        stroke="var(--accent)"
                        strokeWidth="3"
                      />
                      <path
                        d="M10 150 Q 110 60, 210 110 T 390 90"
                        stroke="var(--surface-line)"
                        strokeDasharray="4 4"
                        strokeWidth="2"
                      />
                      <circle cx="200" cy="80" r="6" fill="var(--ink)" />
                      <circle cx="90" cy="48" r="4" fill="var(--accent)" />
                      <circle cx="310" cy="55" r="4" fill="var(--accent)" />
                    </svg>
                    <div className="absolute bottom-4 end-4 flex gap-2">
                      {skeleton.card.chips.map((chip) => (
                        <bdi
                          key={chip}
                          dir="ltr"
                          className="rounded-full bg-canvas/80 px-2.5 py-0.5 font-mono text-[10px] text-ink ring-1 ring-line/60"
                        >
                          {chip}
                        </bdi>
                      ))}
                    </div>
                  </div>

                  <p className="text-sm leading-7 text-muted">{skeleton.card.body}</p>

                  <footer className="flex flex-wrap items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-[11px] text-muted">
                      <Icon name="speed" className="h-4 w-4 text-accent" />
                      {skeleton.card.footer}
                    </span>
                    <span className="rounded-full bg-accent px-4 py-1.5 text-xs font-bold text-accent-ink">
                      {skeleton.card.cta}
                    </span>
                  </footer>
                </article>
              )}
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5">
              {skeletonView ? (
                <SkeletonStats />
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  {skeleton.stats.map((stat) => (
                    <div key={stat.id} className="rounded-xl bg-panel p-4 ring-1 ring-line/60">
                      <Icon name={stat.icon as IconName} className="h-5 w-5 text-accent" />
                      <span className="mt-2 block text-[11px] text-muted">{stat.label}</span>
                      <bdi dir="ltr" className="mt-1 block font-mono text-lg font-bold text-ink">
                        {stat.value}
                      </bdi>
                    </div>
                  ))}
                </div>
              )}

              {skeletonView ? (
                <SkeletonPipeline />
              ) : (
                <div className="flex flex-1 flex-col justify-between gap-4 rounded-xl bg-panel p-5 ring-1 ring-line/60">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-ink">{pipeline.title}</h3>
                    <bdi dir="ltr" className="font-mono text-[10px] text-accent">
                      {pipeline.tag}
                    </bdi>
                  </div>

                  <ul className="space-y-3">
                    {pipeline.steps.map((step) => (
                      <li
                        key={step.id}
                        className="flex items-center justify-between rounded-lg bg-panel-deep p-3"
                      >
                        <span className="flex items-center gap-3">
                          {step.state === "done" ? (
                            <Icon name="check" className="h-5 w-5 text-accent" />
                          ) : step.state === "active" ? (
                            <Icon name="refresh" className="h-5 w-5 animate-spin text-accent" />
                          ) : (
                            <span className="flex h-5 w-5 items-center justify-center">
                              <span className="h-2.5 w-2.5 rounded-full border border-muted" />
                            </span>
                          )}
                          <span
                            className={`text-xs ${
                              step.state === "idle" ? "text-muted" : "text-ink"
                            }`}
                          >
                            {step.label}
                          </span>
                        </span>
                        <span
                          className={`font-mono text-[10px] ${
                            step.state === "active" ? "text-accent" : "text-muted"
                          }`}
                        >
                          {step.time}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="h-2 overflow-hidden rounded-full bg-panel-deep">
                    <div
                      className="h-full rounded-full bg-accent shadow-[0_0_8px_var(--accent-glow)]"
                      style={{ width: `${pipeline.progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-14">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-danger" />
            <bdi dir="ltr" className="font-mono text-[10px] uppercase tracking-wider text-danger">
              {fallback.eyebrow}
            </bdi>
          </div>
          <h2 data-reveal className="mt-2 text-2xl font-black text-ink">
            {fallback.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">{fallback.summary}</p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-panel p-8 text-center shadow-2xl ring-1 ring-line/70">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -end-12 h-48 w-48 rounded-full bg-accent/5 blur-3xl"
              />

              <div className="relative mb-6 h-36 w-36">
                <FractureMark />
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-danger px-3 py-0.5 font-mono text-[10px] font-bold text-[#091026]">
                  {fallback.badge}
                </span>
              </div>

              <bdi dir="ltr" className="text-[11px] font-bold text-accent">
                {fallback.notFoundEyebrow}
              </bdi>
              <h3 className="mt-2 text-2xl font-black text-ink">{fallback.notFoundTitle}</h3>
              <p className="mt-2 max-w-md text-sm leading-7 text-muted">
                {fallback.notFoundBody}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a href={localizeUrl("/", content.locale)} className={PRIMARY}>
                  {fallback.notFoundAction}
                </a>
                <button type="button" onClick={() => pushNotice("info")} className={SECONDARY}>
                  {fallback.report}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-6">
            <div className="rounded-2xl bg-panel p-6 shadow-xl ring-1 ring-line/70">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-danger/10 text-danger ring-1 ring-danger/30">
                    <Icon name="server" className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-base font-black text-ink">{fallback.serverTitle}</h3>
                    <bdi dir="ltr" className="font-mono text-[10px] text-danger">
                      {fallback.serverCode}
                    </bdi>
                  </div>
                </div>
                <bdi
                  dir="ltr"
                  className="rounded-full bg-danger px-2.5 py-1 font-mono text-[10px] font-bold text-[#091026]"
                >
                  {fallback.serverSeverity}
                </bdi>
              </div>

              <div
                dir="ltr"
                className="mt-4 space-y-1 overflow-x-auto rounded-lg bg-canvas p-3 font-mono text-[10px] leading-6 text-muted ring-1 ring-line/60"
              >
                {fallback.terminal.map((line, index) => (
                  <p
                    key={line}
                    className={
                      index === 0 ? "text-danger" : index === 2 ? "text-accent" : undefined
                    }
                  >
                    {line}
                  </p>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] text-muted">{fallback.serverNote}</span>
                <button type="button" onClick={() => pushNotice("success")} className={PRIMARY}>
                  <Icon name="refresh" className="h-4 w-4" />
                  {fallback.serverAction}
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-panel p-6 ring-1 ring-line/70">
              <div className="flex items-center justify-between border-b border-line/60 pb-3">
                <span className="flex items-center gap-2">
                  <Icon name="database" className="h-5 w-5 text-accent" />
                  <h3 className="text-sm font-bold text-ink">{fallback.dataTitle}</h3>
                </span>
                <bdi dir="ltr" className="font-mono text-[10px] text-muted">
                  {fallback.dataTag}
                </bdi>
              </div>

              <div className="mt-4 flex flex-col items-center rounded-xl bg-panel-deep p-6 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-panel text-muted">
                  <Icon name="wifiOff" className="h-5 w-5" />
                </span>
                <h4 className="mt-3 text-sm font-bold text-ink">{fallback.dataEmptyTitle}</h4>
                <p className="mt-1 max-w-xs text-xs leading-6 text-muted">
                  {fallback.dataEmptyBody}
                </p>
                <button type="button" onClick={() => pushNotice("warning")} className={`${SECONDARY} mt-4`}>
                  <Icon name="refresh" className="h-4 w-4" />
                  {fallback.dataAction}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-panel-soft/40 py-14">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-tech" />
                <bdi dir="ltr" className="font-mono text-[10px] uppercase tracking-wider text-tech">
                  {copy.notices.eyebrow}
                </bdi>
              </div>
              <h2 data-reveal className="mt-2 text-2xl font-black text-ink">
                {copy.notices.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">{copy.notices.summary}</p>
            </div>
            <bdi
              dir="ltr"
              className="self-start rounded-full bg-panel px-3 py-1 font-mono text-[10px] text-muted ring-1 ring-line/60 sm:self-auto"
            >
              {copy.demoTag}
            </bdi>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {copy.notices.items.map((item) => (
              <Notice
                key={item.id}
                variant={item.id}
                label={item.label}
                title={item.title}
                body={item.body}
                time={item.time}
                progress={item.progress}
              />
            ))}
          </div>
        </div>
      </section>

      <ConnectionBanner
        copy={{
          title: copy.offline.title,
          note: copy.offline.note,
          reconnecting: copy.offline.reconnecting,
          retry: copy.offline.retry,
          dismiss: copy.dismiss,
        }}
        online={!offline}
        onRetry={() => {
          setOffline(false);
          pushNotice("success", copy.offline.restore);
        }}
        onDismiss={() => setOffline(false)}
      />
    </>
  );
}
