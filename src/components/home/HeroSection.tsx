import type { CSSProperties } from "react";

import type { HomeHero } from "../../content/types";
import { Icon } from "../ui/Icon";
import { BrandEmblem } from "../layout/BrandMark";
import { MetricsPanel } from "./MetricsPanel";
import { Typewriter } from "../motion/Typewriter";
import { useButtonFill } from "../motion/useButtonFill";
import { useParallax } from "../motion/useParallax";

// الستارة: العناصر تدخل من اليمين واليسار بالتناسب مع تأخر متدرّج.
const fromRight = (index: number) =>
  ({ "--i": index, "--reveal-x": "min(55vw, 420px)" }) as CSSProperties;
const fromLeft = (index: number) =>
  ({ "--i": index, "--reveal-x": "min(-55vw, -420px)" }) as CSSProperties;

interface HeroSectionProps {
  brand: string;
  hero: HomeHero;
}

export function HeroSection({ brand, hero }: HeroSectionProps) {
  const glow = useParallax<HTMLDivElement>();
  const primary = useButtonFill<HTMLAnchorElement>();
  const secondary = useButtonFill<HTMLAnchorElement>();

  return (
    <section
      id="top"
      data-glow
      className="relative isolate flex w-full flex-col items-center overflow-x-clip pb-16 pt-28 text-center sm:pt-32 lg:pb-24 lg:pt-36"
    >
      <div
        ref={glow}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-8 -z-10 flex justify-center"
      >
        <div className="relative h-[24rem] w-[44rem] max-w-[95vw]">
          <div className="absolute inset-0 rounded-full bg-accent/15 blur-[110px] motion-safe:animate-hero-glow" />
          <div className="absolute inset-x-12 bottom-8 top-12 rounded-full bg-accent/10 blur-[90px] motion-safe:animate-hero-glow [animation-delay:-8s]" />
        </div>
      </div>

      <div
        data-reveal
        style={fromLeft(0)}
        className="inline-flex items-center gap-3 rounded-full bg-panel/80 py-2 pe-5 ps-3 shadow-[0_0_28px_var(--accent-glow)] ring-1 ring-line/80 backdrop-blur-md"
      >
        <span className="brand-tile shrink-0">
          <BrandEmblem className="h-10 w-10 drop-shadow-[0_0_12px_var(--accent-glow)]" />
        </span>
        <span className="flex flex-col items-start gap-1">
          <span className="flex items-baseline gap-2">
            <span className="text-lg font-black leading-none text-ink">{brand}</span>
            <span
              dir="ltr"
              className="font-mono text-[8px] uppercase leading-none tracking-[0.22em] text-accent"
            >
              Software Team
            </span>
          </span>
          <span
            aria-hidden="true"
            className="h-0.5 w-full rounded-full bg-accent shadow-[0_0_10px_var(--accent-glow)]"
          />
        </span>
      </div>

      <h1
        data-reveal
        style={fromRight(1)}
        className="mt-8 max-w-4xl text-balance text-[2.25rem] font-black leading-[1.25] tracking-tight text-ink sm:text-[3rem] lg:text-[3.5rem]"
      >
        {hero.lead}
        <span className="mt-1 block text-accent [text-shadow:0_0_30px_var(--accent-glow)]">
          {hero.accent}
        </span>
      </h1>

      {/* السطر الحيّ: بادئة ثابتة وكلمة تُكتب وتُمسح ثم تليها التالية. */}
      <p
        data-reveal
        style={fromLeft(2)}
        className="mt-5 flex min-h-[1.9em] flex-wrap items-center justify-center gap-x-2.5 gap-y-1"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          {hero.typedLabel}
        </span>
        <Typewriter
          words={hero.typed}
          className="text-base font-bold text-accent [text-shadow:0_0_18px_var(--accent-glow)] sm:text-lg"
        />
      </p>

      <p
        data-reveal
        style={fromRight(3)}
        className="mt-4 max-w-3xl text-balance text-base leading-8 text-muted sm:text-lg"
      >
        {hero.summary}
      </p>

      <div
        data-reveal
        style={fromLeft(4)}
        className="mt-10 flex w-full max-w-md flex-col items-stretch gap-3 sm:max-w-none sm:flex-row sm:items-center sm:justify-center"
      >
        <a
          ref={primary}
          href="#contact"
          className="relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-8 py-3.5 text-lg font-black text-accent-ink shadow-[0_0_26px_var(--accent-glow)] transition-all hover:brightness-110 hover:shadow-[0_0_36px_var(--accent-glow)] active:scale-[0.98]"
        >
          <span aria-hidden="true" className="btn-fill" />
          <Icon name="bolt" className="h-5 w-5" />
          {hero.primary}
        </a>
        <a
          ref={secondary}
          href="#services"
          className="relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border-2 border-accent bg-panel/80 px-8 py-3.5 text-lg font-bold text-ink shadow-[0_0_18px_var(--accent-glow)] transition-all hover:bg-accent/10 hover:text-accent active:scale-[0.98]"
        >
          <span aria-hidden="true" className="btn-fill" />
          <Icon name="terminal" className="h-5 w-5" />
          {hero.secondary}
        </a>
      </div>

      <MetricsPanel metrics={hero.metrics} />
    </section>
  );
}
