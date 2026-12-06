import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import {
  IndustrialLightingRig,
  createEngineeringMaterials,
  useIndustrialSurfaceMaps,
} from './EngineeringMaterials';
import {
  SocketCapBolt,
  createCoolingFinGeometry,
  createGearGeometry,
  createLatheProfileGeometry,
  createRoundedBoxGeometry,
} from './PrecisionGeometry';

interface BlueprintComponentProps {
  /** Normalized scroll progress [0..1] */
  progress: number;
  reducedMotion: boolean;
}

/**
 * Scroll-driven CAD-to-Reality transformation using synchronized WebGL clipping planes
 * and a precision scan plane sweeping left-to-right across a multi-part traction gearbox
 * & turbine drive assembly. Fully reversible on reverse scroll.
 */
export function BlueprintComponent({ progress, reducedMotion }: BlueprintComponentProps) {
  const groupRef = useRef<THREE.Group>(null);
  const scanPlaneRef = useRef<THREE.Mesh>(null);
  const { camera } = useThree();
  const surfaceMaps = useIndustrialSurfaceMaps();

  // Clipping planes in world X-space:
  // solidClipPlane shows x <= scanX (normal (-1, 0, 0), constant = scanX)
  // wireClipPlane shows x >= scanX (normal (+1, 0, 0), constant = -scanX)
  const solidClipPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(-1, 0, 0), -2.5), []);
  const wireClipPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(1, 0, 0), 2.5), []);

  const solidMaterials = useMemo(
    () =>
      createEngineeringMaterials(surfaceMaps, {
        clippingPlanes: [solidClipPlane],
      }),
    [surfaceMaps, solidClipPlane]
  );

  const wireBlueMat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: new THREE.Color('#4A9DCE'),
        transparent: true,
        opacity: 0.92,
        clippingPlanes: [wireClipPlane],
      }),
    [wireClipPlane]
  );

  const wireSilverMat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: new THREE.Color('#D7DDE2'),
        transparent: true,
        opacity: 0.45,
        clippingPlanes: [wireClipPlane],
      }),
    [wireClipPlane]
  );

  // Subtle ghost blueprint wireframe lines that remain faintly visible during mid-transition
  const ghostWireMat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: new THREE.Color('#4A9DCE'),
        transparent: true,
        opacity: 0.16,
      }),
    []
  );

  const geo = useMemo(() => {
    const mainHousing = createLatheProfileGeometry(
      [
        [0.95, -0.92],
        [1.16, -0.92],
        [1.20, -0.86],
        [1.20, -0.52],
        [1.25, -0.48],
        [1.25, -0.38],
        [1.19, -0.34],
        [1.19, 0.34],
        [1.25, 0.38],
        [1.25, 0.48],
        [1.20, 0.52],
        [1.20, 0.86],
        [1.16, 0.92],
        [0.95, 0.92],
        [0.95, 0.82],
        [0.90, 0.78],
        [0.90, -0.78],
        [0.95, -0.82],
        [0.95, -0.92],
      ],
      64
    );

    const flange = createLatheProfileGeometry(
      [
        [0.42, -0.10],
        [0.64, -0.10],
        [0.68, 0.04],
        [1.14, 0.05],
        [1.42, 0.08],
        [1.46, 0.04],
        [1.46, -0.06],
        [1.42, -0.09],
        [0.42, -0.10],
      ],
      56
    );

    const driveShaft = createLatheProfileGeometry(
      [
        [0.01, -1.42],
        [0.21, -1.42],
        [0.24, -1.38],
        [0.24, -1.06],
        [0.32, -1.02],
        [0.32, 1.02],
        [0.24, 1.06],
        [0.24, 1.44],
        [0.20, 1.48],
        [0.01, 1.48],
      ],
      40
    );

    const involuteGear = createGearGeometry({
      teeth: 22,
      outerRadius: 0.56,
      rootRadius: 0.45,
      boreRadius: 0.24,
      depth: 0.26,
      bevelSize: 0.015,
    });

    const coolingFin = createCoolingFinGeometry({
      radialHeight: 0.14,
      baseThickness: 0.042,
      tipThickness: 0.02,
      length: 1.56,
    });

    const mountingLug = createRoundedBoxGeometry({
      width: 0.36,
      height: 0.48,
      depth: 0.94,
      radius: 0.07,
      bevelSize: 0.02,
    });

    return {
      mainHousing,
      flange,
      driveShaft,
      involuteGear,
      coolingFin,
      mountingLug,
      edgesHousing: new THREE.EdgesGeometry(mainHousing, 20),
      edgesFlange: new THREE.EdgesGeometry(flange, 20),
      edgesShaft: new THREE.EdgesGeometry(driveShaft, 20),
      edgesGear: new THREE.EdgesGeometry(involuteGear, 16),
      edgesLug: new THREE.EdgesGeometry(mountingLug, 14),
    };
  }, []);

  useEffect(() => {
    return () => {
      solidMaterials.dispose();
      wireBlueMat.dispose();
      wireSilverMat.dispose();
      ghostWireMat.dispose();
      Object.values(geo).forEach((g) => g.dispose());
    };
  }, [solidMaterials, wireBlueMat, wireSilverMat, ghostWireMat, geo]);

  const ribAngles = useMemo(() => {
    const list: number[] = [];
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const deg = (a * 180) / Math.PI;
      if (!(deg > 340 || deg < 20 || (deg > 160 && deg < 200))) {
        list.push(a);
      }
    }
    return list;
  }, []);

  const boltAngles = useMemo(
    () => Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2),
    []
  );

  useFrame((state) => {
    const p = THREE.MathUtils.clamp(progress, 0, 1);
    const t = state.clock.getElapsedTime();

    // Sweep scan plane from x = -2.15 (100% CAD wireframe) to x = +2.15 (100% solid machined metal)
    const scanX = THREE.MathUtils.lerp(-2.15, 2.15, p);
    solidClipPlane.constant = scanX;
    wireClipPlane.constant = -scanX;

    // Subtle transition fade at extreme ends
    ghostWireMat.opacity = Math.sin(p * Math.PI) * 0.14;

    if (scanPlaneRef.current) {
      scanPlaneRef.current.position.x = scanX;
      scanPlaneRef.current.visible = p > 0.02 && p < 0.98;
    }

    if (groupRef.current) {
      const targetRotY = -0.36 + p * 1.12 + (reducedMotion ? 0 : Math.sin(t * 0.28) * 0.035);
      const targetRotX = 0.28 - p * 0.1;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        0.08
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        0.08
      );
    }

    const targetCamZ = 4.95 - p * 0.35;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.06);
    camera.lookAt(0, 0, 0);
  });

  const lightScale = THREE.MathUtils.smoothstep(progress, 0.08, 0.85);

  return (
    <>
      <color attach="background" args={['#090B0E']} />
      <IndustrialLightingRig intensityScale={0.28 + lightScale * 0.82} />

      {/* Precision CAD Scan Laser Plane marking the transition boundary */}
      <mesh ref={scanPlaneRef} rotation={[0, Math.PI / 2, 0]} visible={false}>
        <ringGeometry args={[1.68, 1.71, 64]} />
        <meshBasicMaterial color="#4A9DCE" side={THREE.DoubleSide} transparent opacity={0.85} />
      </mesh>

      <group ref={groupRef} scale={1.04}>
        {/* Main Stator / Gearbox Housing (Solid behind scan plane, CAD wireframe ahead) */}
        <mesh
          geometry={geo.mainHousing}
          rotation={[Math.PI / 2, 0, 0]}
          material={solidMaterials.castTitanium}
          castShadow
          receiveShadow
        />
        <lineSegments
          geometry={geo.edgesHousing}
          rotation={[Math.PI / 2, 0, 0]}
          material={wireBlueMat}
        />
        <lineSegments
          geometry={geo.edgesHousing}
          rotation={[Math.PI / 2, 0, 0]}
          material={ghostWireMat}
        />

        {/* Front & Rear Flanges + Socket Bolts */}
        {[-0.96, 0.96].map((z, idx) => (
          <group
            key={idx}
            position={[0, 0, z]}
            rotation={[idx === 1 ? Math.PI / 2 : -Math.PI / 2, 0, 0]}
          >
            <mesh
              geometry={geo.flange}
              material={solidMaterials.machinedSteel}
              castShadow
              receiveShadow
            />
            <lineSegments geometry={geo.edgesFlange} material={wireSilverMat} />
            {boltAngles.map((angle, bIdx) => (
              <SocketCapBolt
                key={bIdx}
                position={[Math.cos(angle) * 1.29, 0.08, Math.sin(angle) * 1.29]}
                scale={0.95}
                metalMaterial={solidMaterials.polishedChrome}
                recessMaterial={solidMaterials.darkRecess}
              />
            ))}
          </group>
        ))}

        {/* Tapered Cooling Fins */}
        {ribAngles.map((angle, idx) => (
          <mesh
            key={idx}
            geometry={geo.coolingFin}
            position={[Math.cos(angle) * 1.22, Math.sin(angle) * 1.22, 0]}
            rotation={[0, 0, angle]}
            material={solidMaterials.castTitanium}
            castShadow
          />
        ))}

        {/* Precision Involute Drive Gear inside assembly */}
        <mesh
          geometry={geo.involuteGear}
          position={[0, 0, 1.24]}
          material={solidMaterials.polishedChrome}
          castShadow
        />
        <lineSegments
          geometry={geo.edgesGear}
          position={[0, 0, 1.24]}
          material={wireBlueMat}
        />

        {/* Stepped Central Drive Shaft */}
        <mesh
          geometry={geo.driveShaft}
          rotation={[Math.PI / 2, 0, 0]}
          material={solidMaterials.polishedChrome}
          castShadow
        />
        <lineSegments
          geometry={geo.edgesShaft}
          rotation={[Math.PI / 2, 0, 0]}
          material={wireSilverMat}
        />

        {/* Lateral Cast Mounting Lugs */}
        {[-1.32, 1.32].map((x, idx) => (
          <group key={idx} position={[x, -0.22, 0]}>
            <mesh geometry={geo.mountingLug} material={solidMaterials.castTitanium} castShadow />
            <lineSegments geometry={geo.edgesLug} material={wireBlueMat} />
            <mesh
              rotation={[0, 0, Math.PI / 2]}
              material={solidMaterials.machinedSteel}
            >
              <cylinderGeometry args={[0.16, 0.16, 0.42, 28]} />
            </mesh>
          </group>
        ))}

        {/* CAD Measurement Datum Rings */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.72, 0.005, 8, 120]} />
          <meshBasicMaterial
            color="#4A9DCE"
            transparent
            opacity={0.55 * (1 - progress * 0.35)}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[1.82, 0.004, 8, 120]} />
          <meshBasicMaterial
            color="#D7DDE2"
            transparent
            opacity={0.32 * (1 - progress * 0.45)}
          />
        </mesh>
      </group>
    </>
  );
}
