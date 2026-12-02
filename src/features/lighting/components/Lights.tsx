import { useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import type { PointLight } from "three";

import { LIGHTS } from "../config/lighting.config";
import type { LightingFrame, LightingPalette } from "../types";

interface Props {
  frame: RefObject<LightingFrame>;
  palette: LightingPalette;
}

export function Lights({ frame, palette }: Props) {
  const rim = useRef<PointLight>(null);

  useFrame(() => {
    if (rim.current) rim.current.intensity = frame.current.rimIntensity;
  });

  return (
    <>
      <directionalLight
        color={LIGHTS.key.color}
        intensity={LIGHTS.key.intensity}
        position={[...LIGHTS.key.position]}
      />
      <pointLight
        ref={rim}
        color={palette.accent}
        distance={LIGHTS.rim.distance}
        position={[...LIGHTS.rim.position]}
      />
    </>
  );
}
