import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import {
  IndustrialLightingRig,
  createEngineeringMaterials,
  useIndustrialSurfaceMaps,
} from './EngineeringMaterials';
import { SocketCapBolt, createLatheProfileGeometry } from './PrecisionGeometry';

export function FinaleComponent({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const surfaceMaps = useIndustrialSurfaceMaps();

  const materials = useMemo(
    () => createEngineeringMaterials(surfaceMaps),
    [surfaceMaps]
  );

  const geo = useMemo(() => {
    const casing = createLatheProfileGeometry(
      [
        [1.06, -1.08],
        [1.30, -1.08],
        [1.35, -1.02],
        [1.35, -0.62],
        [1.42, -0.58],
        [1.42, -0.46],
        [1.34, -0.42],
        [1.34, 0.42],
        [1.42, 0.46],
        [1.42, 0.58],
        [1.35, 0.62],
        [1.35, 1.02],
        [1.30, 1.08],
        [1.06, 1.08],
        [1.06, 0.98],
        [1.0, 0.94],
        [1.0, -0.94],
        [1.06, -0.98],
        [1.06, -1.08],
      ],
      72
    );

    const flange = createLatheProfileGeometry(
      [
        [0.48, -0.09],
        [1.14, -0.09],
        [1.50, -0.05],
        [1.50, 0.05],
        [1.14, 0.09],
        [0.48, 0.09],
        [0.48, -0.09],
      ],
      64
    );

    const shaft = createLatheProfileGeometry(
      [
        [0.01, -1.45],
        [0.28, -1.45],
        [0.32, -1.4],
        [0.32, -1.0],
        [0.42, -0.96],
        [0.42, 0.96],
        [0.32, 1.0],
        [0.32, 1.4],
        [0.28, 1.45],
        [0.01, 1.45],
      ],
      48
    );

    return { casing, flange, shaft };
  }, []);

  useEffect(() => {
    return () => {
      materials.dispose();
      Object.values(geo).forEach((g) => g.dispose());
    };
  }, [materials, geo]);

  const bolts = useMemo(
    () => Array.from({ length: 14 }, (_, i) => (i / 14) * Math.PI * 2),
    []
  );

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.075 + 0.42;
    groupRef.current.position.z = -1.15 + Math.sin(t * 0.25) * 0.16;
  });

  return (
    <>
      <color attach="background" args={['#090B0E']} />
      <fog attach="fog" args={['#090B0E', 2.6, 8.0]} />
      <IndustrialLightingRig intensityScale={0.85} />

      <group ref={groupRef} position={[1.4, -0.08, -1.15]} rotation={[0.26, 0.42, -0.18]} scale={1.32}>
        <mesh
          geometry={geo.casing}
          rotation={[Math.PI / 2, 0, 0]}
          material={materials.castTitanium}
        />
        {[-1.08, 1.08].map((z, idx) => (
          <group
            key={idx}
            position={[0, 0, z]}
            rotation={[idx === 1 ? Math.PI / 2 : -Math.PI / 2, 0, 0]}
          >
            <mesh geometry={geo.flange} material={materials.machinedSteel} />
            {bolts.map((a, bIdx) => (
              <SocketCapBolt
                key={bIdx}
                position={[Math.cos(a) * 1.32, 0.07, Math.sin(a) * 1.32]}
                scale={0.95}
                metalMaterial={materials.polishedChrome}
                recessMaterial={materials.darkRecess}
              />
            ))}
          </group>
        ))}
        <mesh
          geometry={geo.shaft}
          rotation={[Math.PI / 2, 0, 0]}
          material={materials.polishedChrome}
        />
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.76, 0.005, 8, 120]} />
          <meshBasicMaterial color="#4A9DCE" transparent opacity={0.38} />
        </mesh>
      </group>
    </>
  );
}
