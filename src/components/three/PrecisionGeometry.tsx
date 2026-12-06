import * as THREE from 'three';

/**
 * Generates a realistic involute-inspired pinion / gear wheel geometry
 * with center bore and chamfered bevel edges.
 */
export function createGearGeometry({
  teeth = 18,
  outerRadius = 0.42,
  rootRadius = 0.34,
  boreRadius = 0.14,
  depth = 0.28,
  bevelSize = 0.014,
}: {
  teeth?: number;
  outerRadius?: number;
  rootRadius?: number;
  boreRadius?: number;
  depth?: number;
  bevelSize?: number;
}): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.18;
    const a2 = a0 + step * 0.32;
    const a3 = a0 + step * 0.54;
    const a4 = a0 + step * 0.68;

    const p0x = Math.cos(a0) * rootRadius;
    const p0y = Math.sin(a0) * rootRadius;
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);

    shape.lineTo(Math.cos(a1) * rootRadius, Math.sin(a1) * rootRadius);
    shape.lineTo(Math.cos(a2) * outerRadius, Math.sin(a2) * outerRadius);
    shape.lineTo(Math.cos(a3) * outerRadius, Math.sin(a3) * outerRadius);
    shape.lineTo(Math.cos(a4) * rootRadius, Math.sin(a4) * rootRadius);
  }
  shape.closePath();

  if (boreRadius > 0) {
    const hole = new THREE.Path();
    hole.absarc(0, 0, boreRadius, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevelSize > 0,
    bevelThickness: bevelSize,
    bevelSize,
    bevelSegments: 2,
    curveSegments: 24,
  });
  geo.center();
  return geo;
}

/**
 * Generates a beveled, rounded rectangular casting profile (ideal for split gear cases,
 * terminal enclosures, mounting bases, and structural flanges).
 */
export function createRoundedBoxGeometry({
  width,
  height,
  depth,
  radius = 0.08,
  bevelSize = 0.02,
  holeRadius = 0,
}: {
  width: number;
  height: number;
  depth: number;
  radius?: number;
  bevelSize?: number;
  holeRadius?: number;
}): THREE.ExtrudeGeometry {
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw * 0.45, hh * 0.45);

  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  if (holeRadius > 0) {
    const hole = new THREE.Path();
    hole.absarc(0, 0, holeRadius, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevelSize > 0,
    bevelThickness: bevelSize,
    bevelSize,
    bevelSegments: 3,
    curveSegments: 16,
  });
  geo.center();
  return geo;
}

/**
 * Generates a beveled tapered cooling fin (draft-angle trapezoidal profile)
 * matching real cast iron / S.G. iron motor housings.
 */
export function createCoolingFinGeometry({
  radialHeight = 0.16,
  baseThickness = 0.044,
  tipThickness = 0.022,
  length = 1.85,
}: {
  radialHeight?: number;
  baseThickness?: number;
  tipThickness?: number;
  length?: number;
}): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-radialHeight / 2, -baseThickness / 2);
  shape.lineTo(radialHeight / 2, -tipThickness / 2);
  shape.lineTo(radialHeight / 2, tipThickness / 2);
  shape.lineTo(-radialHeight / 2, baseThickness / 2);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: length,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.008,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

/**
 * Generates a thick-walled, chamfered annular cylinder or stepped lathe ring
 * from `[radius, y]` pairs so every bore has real wall thickness and 45° bevels.
 */
export function createLatheProfileGeometry(
  profile: Array<[number, number]>,
  segments = 64,
  phiStart = 0,
  phiLength = Math.PI * 2
): THREE.LatheGeometry {
  const pts = profile.map(([r, y]) => new THREE.Vector2(r, y));
  const geo = new THREE.LatheGeometry(pts, segments, phiStart, phiLength);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Reusable machined Hex/Socket Fastener with chamfered washer & dark Allen socket recess.
 */
interface FastenerProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  metalMaterial: THREE.Material;
  recessMaterial: THREE.Material;
  castShadow?: boolean;
}

export function SocketCapBolt({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  metalMaterial,
  recessMaterial,
  castShadow = false,
}: FastenerProps) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Machined washer */}
      <mesh position={[0, 0.008, 0]} material={metalMaterial}>
        <cylinderGeometry args={[0.058, 0.062, 0.016, 20]} />
      </mesh>
      {/* Cylindrical knurled/chamfered cap head */}
      <mesh position={[0, 0.036, 0]} material={metalMaterial} castShadow={castShadow}>
        <cylinderGeometry args={[0.04, 0.044, 0.044, 18]} />
      </mesh>
      {/* Hex socket recess */}
      <mesh position={[0, 0.056, 0]} material={recessMaterial}>
        <cylinderGeometry args={[0.022, 0.022, 0.012, 6]} />
      </mesh>
    </group>
  );
}

export function HexFlangeBolt({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  metalMaterial,
  castShadow = false,
}: Omit<FastenerProps, 'recessMaterial'>) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Hardened washer */}
      <mesh position={[0, 0.008, 0]} material={metalMaterial}>
        <cylinderGeometry args={[0.062, 0.064, 0.016, 20]} />
      </mesh>
      {/* Chamfered hex head */}
      <mesh position={[0, 0.032, 0]} material={metalMaterial} castShadow={castShadow}>
        <cylinderGeometry args={[0.044, 0.048, 0.036, 6]} />
      </mesh>
      {/* Chamfer cap */}
      <mesh position={[0, 0.054, 0]} material={metalMaterial}>
        <cylinderGeometry args={[0.032, 0.044, 0.01, 16]} />
      </mesh>
    </group>
  );
}
