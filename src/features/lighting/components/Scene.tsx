import { useEffect, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type { PerspectiveCamera } from "three";

import { CAMERA, MOTION } from "../config/lighting.config";
import type { PointerTarget } from "../hooks/usePointer";
import { lerp } from "../lib/math";
import { computeFrame } from "../lib/motion";
import type {
  LightingFeatures,
  LightingFrame,
  LightingPalette,
  StageTelemetry,
} from "../types";
import { Bloom } from "./Bloom";
import { Bolt } from "./Bolt";
import { Dust } from "./Dust";
import { Lights } from "./Lights";
import { Studio } from "./Studio";

interface Props {
  features: LightingFeatures;
  mobile: boolean;
  palette: LightingPalette;
  background: "scene" | "transparent";
  scrollProgress: RefObject<number>;
  pointer: RefObject<PointerTarget>;
  telemetry: RefObject<StageTelemetry>;
}

/** تنعيم مستقل عن معدل الإطارات (يطابق عامل التنعيم لكل إطار عند 60fps). */
const damp = (current: number, target: number, k: number, delta: number) =>
  lerp(current, target, 1 - Math.pow(1 - k, delta * 60));

export function Scene({
  features,
  mobile,
  palette,
  background,
  scrollProgress,
  pointer,
  telemetry,
}: Props) {
  const size = useThree((state) => state.size);
  const camera = useThree((state) => state.camera) as PerspectiveCamera;

  // على الشاشات الضيقة نبعد الكاميرا ليظهر الشكل كاملًا
  useEffect(() => {
    camera.position.z =
      size.width / size.height < CAMERA.narrowAspect ? CAMERA.zNarrow : CAMERA.zWide;
  }, [camera, size.width, size.height]);

  const smoothed = useRef({ progress: scrollProgress.current, px: 0, py: 0 });
  const frame = useRef<LightingFrame>(
    computeFrame({
      progress: scrollProgress.current,
      time: 0,
      pointer: { x: 0, y: 0 },
      halfWidth: 1,
      mobile,
      features,
    }),
  );

  // الحساب الوحيد للإطار (أولوية -2 ليسبق بقية المكوّنات)
  useFrame((state, delta) => {
    const values = smoothed.current;
    values.progress = damp(values.progress, scrollProgress.current, MOTION.scrollSmoothing, delta);
    values.px = damp(values.px, pointer.current.x, MOTION.pointerSmoothing, delta);
    values.py = damp(values.py, pointer.current.y, MOTION.pointerSmoothing, delta);

    const halfWidth =
      Math.tan((camera.fov * Math.PI) / 360) * camera.position.z * camera.aspect;

    const next = computeFrame({
      progress: values.progress,
      time: state.clock.elapsedTime,
      pointer: { x: values.px, y: values.py },
      halfWidth,
      mobile,
      features,
    });

    frame.current = next;
    telemetry.current.progress = values.progress;
    telemetry.current.opacity = next.opacity;
  }, -2);

  return (
    <>
      {background === "scene" ? <color attach="background" args={[palette.background]} /> : null}
      <Studio />
      <Lights frame={frame} palette={palette} />
      <Dust frame={frame} palette={palette} />
      <Bolt frame={frame} palette={palette} />
      {!mobile && background === "scene" ? <Bloom frame={frame} /> : null}
    </>
  );
}
