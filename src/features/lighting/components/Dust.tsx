import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import type { Points } from "three";

import { DUST } from "../config/lighting.config";
import { seededRandom } from "../lib/random";
import type { LightingFrame, LightingPalette } from "../types";

interface Props {
  frame: RefObject<LightingFrame>;
  palette: LightingPalette;
}

/** جسيمات خلفية خفيفة تعطي عمقًا. */
export function Dust({ frame, palette }: Props) {
  const points = useRef<Points>(null);

  const positions = useMemo(() => {
    const random = seededRandom(7);
    const array = new Float32Array(DUST.count * 3);
    for (let i = 0; i < DUST.count; i++) {
      array[i * 3] = (random() - 0.5) * 14;
      array[i * 3 + 1] = (random() - 0.5) * 10;
      array[i * 3 + 2] = -random() * 6 - 1;
    }
    return array;
  }, []);

  useFrame(() => {
    const node = points.current;
    if (!node) return;
    node.position.y = frame.current.dust.y;
    node.rotation.y = frame.current.dust.rotY;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={palette.accent}
        size={DUST.size}
        transparent
        opacity={DUST.opacity}
        depthWrite={false}
      />
    </points>
  );
}
