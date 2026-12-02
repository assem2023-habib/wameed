import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group, MeshStandardMaterial } from "three";

import { MATERIAL } from "../config/lighting.config";
import { createBoltGeometry } from "../lib/geometry";
import type { LightingFrame, LightingPalette } from "../types";

interface Props {
  frame: RefObject<LightingFrame>;
  palette: LightingPalette;
}

/** الصاعقة: وجه سيان + جوانب بيضاء. تقرأ الإطار المحسوب وتطبّقه فقط. */
export function Bolt({ frame, palette }: Props) {
  const group = useRef<Group>(null);
  const face = useRef<MeshStandardMaterial>(null);
  const side = useRef<MeshStandardMaterial>(null);
  const geometry = useMemo(createBoltGeometry, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame(() => {
    const node = group.current;
    const values = frame.current;
    if (!node || !face.current || !side.current) return;

    node.visible = values.opacity > 0.01;
    node.rotation.set(values.rotation.x, values.rotation.y, values.rotation.z);
    node.position.set(values.position.x, values.position.y, 0);
    node.scale.setScalar(values.scale);

    face.current.opacity = values.opacity;
    side.current.opacity = values.opacity;
    face.current.emissiveIntensity = values.faceEmissive;
    side.current.emissiveIntensity = values.sideEmissive;
  });

  return (
    <group ref={group}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          ref={face}
          attach="material-0"
          color={palette.accent}
          emissive={palette.accentEmissive}
          roughness={MATERIAL.face.roughness}
          metalness={MATERIAL.face.metalness}
          transparent
        />
        <meshStandardMaterial
          ref={side}
          attach="material-1"
          color={palette.white}
          emissive={palette.whiteEmissive}
          roughness={MATERIAL.side.roughness}
          metalness={MATERIAL.side.metalness}
          transparent
        />
      </mesh>
    </group>
  );
}
