import { ExtrudeGeometry, Shape } from 'three';
import { BOLT_POINTS, EXTRUDE } from '../config/bolt.config';

/**
 * هندسة الصاعقة: مضلّع مُسحوب بتحدّب خفيف.
 * مجموعات المواد في ExtrudeGeometry: 0 = الوجوه الأمامية/الخلفية، 1 = الجوانب.
 */
export function createBoltGeometry(): ExtrudeGeometry {
  const shape = new Shape();
  BOLT_POINTS.forEach(([x, y], i) => (i === 0 ? shape.moveTo(x, y) : shape.lineTo(x, y)));
  shape.closePath();

  const geometry = new ExtrudeGeometry(shape, {
    depth: EXTRUDE.depth,
    bevelEnabled: true,
    bevelThickness: EXTRUDE.bevelThickness,
    bevelSize: EXTRUDE.bevelSize,
    bevelSegments: EXTRUDE.bevelSegments,
    curveSegments: EXTRUDE.curveSegments,
  });
  geometry.center();
  return geometry;
}
