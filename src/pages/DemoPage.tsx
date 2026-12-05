import { useState } from "react";

import { Icon } from "../components/ui/Icon";
import type { SiteContent } from "../content/types";
import { localizeUrl } from "../routes/locale";
import {
  LIGHTING_PRESETS,
  LightingStage,
  type LightingFeatures,
  type LightingQuality,
} from "../features/lighting";

const FEATURE_ORDER: (keyof LightingFeatures)[] = [
  "scroll",
  "fade",
  "float",
  "pointer",
  "pulse",
  "spin",
];

const PRIMARY =
  "inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-ink shadow-[0_0_16px_var(--accent-glow)] transition-all hover:shadow-[0_0_24px_var(--accent-glow)] hover:brightness-110 active:scale-[0.98]";
const SECONDARY =
  "inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-bold text-ink transition-colors hover:border-accent/60 hover:text-accent";

export function DemoPage({ content }: { content: SiteContent }) {
  const copy = content.pages.demo;
  const [features, setFeatures] = useState<LightingFeatures>(LIGHTING_PRESETS.demo);
  const [quality, setQuality] = useState<LightingQuality>("auto");

  return (
    <div className="relative isolate w-full">
      <LightingStage
        preset="demo"
        quality={quality}
        features={features}
        scrollTarget="stage"
        showHud
        className="z-0"
      />

      {/* تدرّج خفيف خلف النص ليبقى مقروءًا فوق الصاعقة */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 start-0 z-[1] w-full bg-gradient-to-l from-canvas/90 via-canvas/45 to-transparent lg:w-[64%]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-28 lg:pt-32">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <header
              data-reveal-group
              className="flex min-h-[72svh] flex-col justify-center py-10"
            >
              <div data-reveal className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-accent shadow-[0_0_10px_var(--accent-glow)]" />
                  <bdi
                    dir="ltr"
                    className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent"
                  >
                    {copy.protocol}
                  </bdi>
                  <bdi
                    dir="ltr"
                    className="rounded bg-panel/80 px-2 py-0.5 font-mono text-[10px] text-muted ring-1 ring-line/60"
                  >
                    {copy.build}
                  </bdi>
                </div>
                <bdi dir="ltr" className="hidden font-mono text-[10px] text-muted sm:block">
                  {copy.stack}
                </bdi>
              </div>

              <p data-reveal className="mt-10 text-sm text-accent">
                {copy.eyebrow}
              </p>
              <h1
                data-reveal
                className="mt-3 text-4xl font-black leading-[1.15] tracking-tight text-ink sm:text-5xl xl:text-6xl"
              >
                {copy.titleLead}{" "}
                <span className="text-accent drop-shadow-[0_0_24px_var(--accent-glow)]">
                  {copy.titleAccent}
                </span>
              </h1>
              <p
                data-reveal
                className="mt-5 max-w-xl text-sm leading-8 text-muted sm:text-base"
              >
                {copy.summary}
              </p>

              <div data-reveal className="mt-6 flex flex-wrap gap-2">
                {copy.chips.map((chip) => (
                  <bdi
                    key={chip}
                    dir="ltr"
                    className="rounded bg-panel/70 px-2.5 py-1 font-mono text-[10px] text-tech ring-1 ring-line/60"
                  >
                    {chip}
                  </bdi>
                ))}
              </div>

              <div data-reveal className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#console" className={PRIMARY}>
                  {copy.primary}
                  <Icon name="arrow" className="h-4 w-4 -rotate-90" />
                </a>
                <a href={localizeUrl("/contact/", content.locale)} className={SECONDARY}>
                  {copy.secondary}
                </a>
              </div>

              <p data-reveal className="mt-10 flex items-center gap-3 text-[11px] text-muted">
                <span aria-hidden="true" className="h-px w-10 bg-line" />
                {copy.scrollHint}
              </p>
            </header>

            {copy.sections.map((section, index) => {
              const end = index % 2 === 1;
              return (
                <section
                  key={section.id}
                  data-reveal
                  className={`flex min-h-[70svh] flex-col justify-center border-t border-line/30 py-14 ${
                    end ? "lg:items-end lg:text-end" : ""
                  }`}
                >
                  <div className={`max-w-xl ${end ? "lg:ms-auto" : ""}`}>
                    <bdi
                      dir="ltr"
                      className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent"
                    >
                      {section.index}
                    </bdi>
                    <h2 className="mt-3 text-2xl font-black tracking-tight text-ink sm:text-3xl">
                      {section.title}
                    </h2>
                    <p className="mt-3 text-sm leading-8 text-muted">{section.summary}</p>
                    <bdi
                      dir="ltr"
                      className="mt-5 inline-block rounded bg-panel/70 px-3 py-1.5 font-mono text-[10px] text-tech ring-1 ring-line/60"
                    >
                      {section.note}
                    </bdi>
                  </div>
                </section>
              );
            })}

            <section className="border-t border-line/40 py-16">
              <div
                data-reveal
                className="rounded-2xl bg-panel/85 p-6 ring-1 ring-line/70 backdrop-blur-md lg:p-8"
              >
                <bdi
                  dir="ltr"
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent"
                >
                  {copy.closing.eyebrow}
                </bdi>
                <h2 className="mt-3 text-2xl font-black tracking-tight text-ink sm:text-3xl">
                  {copy.closing.title}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-8 text-muted">
                  {copy.closing.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
                  {copy.closing.cards.map((card) => (
                    <div
                      key={card.id}
                      className="rounded-xl bg-panel-deep/70 p-4 ring-1 ring-line/60"
                    >
                      <bdi dir="ltr" className="font-mono text-[9px] text-accent">
                        {card.index}
                      </bdi>
                      <h3 className="mt-1.5 text-sm font-bold text-ink">{card.title}</h3>
                      <p className="mt-1 text-[11px] leading-6 text-muted">{card.summary}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={localizeUrl("/contact/", content.locale)} className={PRIMARY}>
                    {copy.closing.primary}
                  </a>
                  <a href={localizeUrl("/process/", content.locale)} className={SECONDARY}>
                    {copy.closing.secondary}
                  </a>
                </div>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-3">
            <div id="console" className="scroll-mt-28 lg:sticky lg:top-24">
              <div
                data-reveal
                className="rounded-2xl bg-panel/90 p-5 shadow-[0_0_32px_rgb(0_0_0/0.35)] ring-1 ring-line/70 backdrop-blur-xl"
              >
                <div className="flex items-center justify-between border-b border-line/60 pb-3">
                  <span className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-panel-deep text-accent">
                      <Icon name="bolt" className="h-4 w-4" />
                    </span>
                    <h2 className="text-sm font-bold text-ink">{copy.console.title}</h2>
                  </span>
                  <bdi
                    dir="ltr"
                    className="flex items-center gap-1.5 rounded-full bg-panel-deep px-2 py-0.5 font-mono text-[9px] text-accent"
                  >
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                    {copy.console.live}
                  </bdi>
                </div>

                <div className="mt-4">
                  <label htmlFor="demo-quality" className="text-[11px] text-muted">
                    {copy.console.qualityLabel}
                  </label>
                  <select
                    id="demo-quality"
                    value={quality}
                    onChange={(event) => setQuality(event.target.value as LightingQuality)}
                    className="mt-1.5 w-full rounded-lg bg-panel-deep px-3 py-2 text-xs text-ink ring-1 ring-line/70 focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    {copy.console.quality.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <ul className="mt-4 space-y-2">
                  {FEATURE_ORDER.map((id) => {
                    const label = copy.console.features.find((item) => item.id === id)?.label;
                    if (!label) return null;
                    const on = features[id];

                    return (
                      <li key={id}>
                        <button
                          type="button"
                          aria-pressed={on}
                          onClick={() =>
                            setFeatures((previous) => ({ ...previous, [id]: !previous[id] }))
                          }
                          className="flex w-full items-center justify-between gap-3 rounded-lg bg-panel-deep/60 px-3 py-2 text-start transition-colors hover:bg-panel-deep"
                        >
                          <span className="text-xs text-ink">{label}</span>
                          <span
                            aria-hidden="true"
                            className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
                              on ? "bg-accent" : "bg-line"
                            }`}
                          >
                            <span
                              className={`absolute top-0.5 h-4 w-4 rounded-full bg-canvas transition-all ${
                                on ? "start-[18px]" : "start-[2px]"
                              }`}
                            />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-4 flex items-center justify-between border-t border-line/60 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setFeatures(LIGHTING_PRESETS.demo);
                      setQuality("auto");
                    }}
                    className="text-[11px] font-bold text-accent hover:underline"
                  >
                    {copy.console.reset}
                  </button>
                  <bdi dir="ltr" className="font-mono text-[9px] text-muted">
                    three · r3f
                  </bdi>
                </div>

                <p className="mt-3 text-[10px] leading-5 text-muted">{copy.console.hint}</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
