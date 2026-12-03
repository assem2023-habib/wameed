import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";

import { StageHud } from "./components/StageHud";
import { DEFAULT_PALETTE, STILL_FEATURES } from "./config/lighting.config";
import { LIGHTING_PRESETS } from "./config/presets";
import { StaticBolt } from "./fallback/StaticBolt";
import { useInView } from "./hooks/useInView";
import { useMobileMode } from "./hooks/useMobileMode";
import { usePointer } from "./hooks/usePointer";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { useStageProgress } from "./hooks/useStageProgress";
import { canUseWebGL } from "./lib/quality";
import type { LightingFeatures, LightingStageProps } from "./types";

// three.js لا يدخل الحزمة الرئيسية: يُحمَّل بعد أول رسم.
const LazyCanvas = lazy(() => import("./LightingCanvas"));

/**
 * مسرح الإضاءة المعزول: يملأ حاويته (`absolute inset-0`) ولا يعرف شيئًا عنها.
 * كل النصوص تأتي من الصفحة، وكل الأرقام من config، وكل السلوك عبر props.
 */
export function LightingStage({
  preset = "hero",
  quality = "auto",
  features,
  scrollTarget = "stage",
  palette,
  background = "scene",
  respectReducedMotion = true,
  showHud = false,
  className = "",
  style,
  fallback,
}: LightingStageProps) {
  const stage = useRef<HTMLDivElement>(null);
  const [webgl] = useState(canUseWebGL);
  // لا نركّب Canvas إلا بعد استقرار تخطيط الـsticky، وإلا قاس R3F ارتفاعًا قديمًا.
  const [mounted, setMounted] = useState(false);
  const mobile = useMobileMode(quality);
  const reduced = useReducedMotion();
  const progress = useStageProgress(stage, scrollTarget);
  const pointer = usePointer(stage);
  const active = useInView(stage);
  const telemetry = useRef({ progress: 0, opacity: 1 });
  // ارتفاع بكسلي صريح: نسبة 100% أو 100svh قد تُقاس قبل استقرار التخطيط.
  // قيمة أولية ثابتة حتى يتطابق HTML المولّد مع الترطيب، ثم تُصحَّح بعد التركيب.
  const [viewportHeight, setViewportHeight] = useState(720);

  useEffect(() => {
    setViewportHeight(window.innerHeight);
    const frame = requestAnimationFrame(() => setMounted(true));
    const onResize = () => setViewportHeight(window.innerHeight);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const resolvedFeatures = useMemo<LightingFeatures>(() => {
    const merged = { ...LIGHTING_PRESETS[preset], ...features };
    return respectReducedMotion && reduced ? STILL_FEATURES : merged;
  }, [preset, features, respectReducedMotion, reduced]);

  const resolvedPalette = { ...DEFAULT_PALETTE, ...palette };
  const bloom = !mobile && background === "scene";

  return (
    <div
      ref={stage}
      aria-hidden="true"
      style={style}
      className={`pointer-events-none absolute inset-0 ${className}`}
    >
      {/*
        اللوحة بمقاس الشاشة لا بمقاس المسرح كله: لو أخذت ارتفاع الصفحة
        لحُسبت الكاميرا على نسبة عرض/ارتفاع خاطئة فظهر الشكل عملاقًا.
        وsticky يجعلها ترافق التمرير داخل المسرح فقط.
      */}
      <div className="sticky top-0 w-full" style={{ height: viewportHeight }}>
        {webgl && mounted ? (
          <Suspense fallback={fallback ?? <StaticBolt />}>
            <LazyCanvas
              features={resolvedFeatures}
              mobile={mobile}
              palette={resolvedPalette}
              background={background}
              scrollProgress={progress}
              pointer={pointer}
              telemetry={telemetry}
              active={active}
            />
          </Suspense>
        ) : (
          fallback ?? <StaticBolt />
        )}

        {showHud ? <StageHud telemetry={telemetry} mobile={mobile} bloom={bloom} /> : null}
      </div>
    </div>
  );
}
