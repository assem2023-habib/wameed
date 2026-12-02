import { Canvas } from "@react-three/fiber";
import { ACESFilmicToneMapping } from "three";

import { Scene } from "./components/Scene";
import { SyncCanvasSize } from "./components/SyncCanvasSize";
import { CAMERA, DPR_MAX } from "./config/lighting.config";
import type { PointerTarget } from "./hooks/usePointer";
import type {
  LightingFeatures,
  LightingPalette,
  StageTelemetry,
} from "./types";
import type { RefObject } from "react";

interface Props {
  features: LightingFeatures;
  mobile: boolean;
  palette: LightingPalette;
  background: "scene" | "transparent";
  scrollProgress: RefObject<number>;
  pointer: RefObject<PointerTarget>;
  telemetry: RefObject<StageTelemetry>;
  active: boolean;
}

/** طبقة WebGL وحدها؛ تُحمَّل كسولًا من LightingStage. */
export default function LightingCanvas({
  features,
  mobile,
  palette,
  background,
  scrollProgress,
  pointer,
  telemetry,
  active,
}: Props) {
  return (
    <Canvas
      style={{ position: "absolute", inset: 0 }}
      dpr={[1, mobile ? DPR_MAX.mobile : DPR_MAX.desktop]}
      camera={{
        fov: CAMERA.fov,
        near: CAMERA.near,
        far: CAMERA.far,
        position: [0, 0, CAMERA.zWide],
      }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        alpha: background === "transparent",
        toneMapping: ACESFilmicToneMapping,
      }}
      frameloop={active ? "always" : "never"}
    >
      <SyncCanvasSize />
      <Scene
        features={features}
        mobile={mobile}
        palette={palette}
        background={background}
        scrollProgress={scrollProgress}
        pointer={pointer}
        telemetry={telemetry}
      />
    </Canvas>
  );
}
