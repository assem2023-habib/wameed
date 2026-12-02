import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group, MeshStandardMaterial } from 'three';
import { COLORS, MATERIAL } from '../config/bolt.config';
import { createBoltGeometry } from '../lib/boltGeometry';
import type { BoltFrame } from '../types';

interface Props {
  frame: MutableRefObject<BoltFrame>;
}

/** الصاعقة نفسها: وجه سيان + جوانب بيضاء. تقرأ الإطار المحسوب وتطبّقه فقط. */
export function Bolt({ frame }: Props) {
  const group = useRef<Group>(null);
  const face = useRef<MeshStandardMaterial>(null);
  const side = useRef<MeshStandardMaterial>(null);
  const geometry = useMemo(createBoltGeometry, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame(() => {
    const g = group.current;
    const f = frame.current;
    if (!g || !face.current || !side.current) return;

    g.visible = f.opacity > 0.01;
    g.rotation.set(f.rotation.x, f.rotation.y, f.rotation.z);
    g.position.set(f.position.x, f.position.y, 0);
    g.scale.setScalar(f.scale);

    face.current.opacity = side.current.opacity = f.opacity;
    face.current.emissiveIntensity = f.faceEmissive;
    side.current.emissiveIntensity = f.sideEmissive;
  });

  return (
    <group ref={group}>
      <mesh geometry={geometry}>
        {/* المجموعة 0: الوجوه الأمامية/الخلفية */}
        <meshStandardMaterial
          ref={face}
          attach="material-0"
          color={COLORS.cyan}
          emissive={COLORS.cyanEmissive}
          roughness={MATERIAL.face.roughness}
          metalness={MATERIAL.face.metalness}
          transparent
        />
        {/* المجموعة 1: الجوانب */}
        <meshStandardMaterial
          ref={side}
          attach="material-1"
          color={COLORS.white}
          emissive={COLORS.whiteEmissive}
          roughness={MATERIAL.side.roughness}
          metalness={MATERIAL.side.metalness}
          transparent
        />
      </mesh>
    </group>
  );
}
