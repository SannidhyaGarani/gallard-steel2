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
  HexFlangeBolt,
  createCoolingFinGeometry,
  createGearGeometry,
  createLatheProfileGeometry,
  createRoundedBoxGeometry,
} from './PrecisionGeometry';

interface HeroTractionAssemblyProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

export function HeroTractionAssembly({
  scrollProgress,
  reducedMotion,
}: HeroTractionAssemblyProps) {
  const groupRef = useRef<THREE.Group>(null);
  const rotorRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const revealRef = useRef(0);
  const { camera, pointer } = useThree();
  const surfaceMaps = useIndustrialSurfaceMaps();

  const materials = useMemo(
    () => createEngineeringMaterials(surfaceMaps),
    [surfaceMaps]
  );

  // Build authentic machined/cast geometries once and dispose on unmount
  const geo = useMemo(() => {
    // 1. Thick-walled stator housing barrel with stepped cooling ribs & machined end spigots
    const statorBarrel = createLatheProfileGeometry(
      [
        [1.06, -1.16],
        [1.26, -1.16],
        [1.30, -1.12],
        [1.30, -0.88],
        [1.34, -0.86],
        [1.34, -0.78],
        [1.29, -0.76],
        [1.29, -0.38],
        [1.34, -0.36],
        [1.34, -0.28],
        [1.29, -0.26],
        [1.29, 0.26],
        [1.34, 0.28],
        [1.34, 0.36],
        [1.29, 0.38],
        [1.29, 0.76],
        [1.34, 0.78],
        [1.34, 0.86],
        [1.30, 0.88],
        [1.30, 1.12],
        [1.26, 1.16],
        [1.06, 1.16],
        [1.06, 1.06],
        [1.02, 1.04],
        [1.02, -1.04],
        [1.06, -1.06],
        [1.06, -1.16],
      ],
      72
    );

    // 2. Stepped, chamfered end-shield flange with labyrinth bearing housing
    const endBell = createLatheProfileGeometry(
      [
        [0.44, -0.14],
        [0.62, -0.14],
        [0.66, -0.09],
        [0.66, 0.04],
        [1.18, 0.06],
        [1.24, 0.10],
        [1.48, 0.10],
        [1.52, 0.06],
        [1.52, -0.06],
        [1.48, -0.10],
        [1.14, -0.10],
        [1.06, -0.14],
        [0.44, -0.14],
      ],
      64
    );

    // 3. Machined stepped output shaft profile
    const steppedShaft = createLatheProfileGeometry(
      [
        [0.01, -1.86],
        [0.22, -1.86],
        [0.25, -1.82],
        [0.25, -1.48],
        [0.34, -1.45],
        [0.34, -1.15],
        [0.40, -1.12],
        [0.40, 1.12],
        [0.34, 1.15],
        [0.34, 1.48],
        [0.28, 1.52],
        [0.28, 1.88],
        [0.24, 1.92],
        [0.01, 1.92],
      ],
      48
    );

    // 4. Precision involute output pinion gear on drive end
    const pinionGear = createGearGeometry({
      teeth: 20,
      outerRadius: 0.48,
      rootRadius: 0.37,
      boreRadius: 0.25,
      depth: 0.28,
      bevelSize: 0.015,
    });

    // 5. Tapered cast cooling fin
    const coolingFin = createCoolingFinGeometry({
      radialHeight: 0.15,
      baseThickness: 0.044,
      tipThickness: 0.02,
      length: 1.94,
    });

    // 6. Terminal junction enclosure & lid
    const terminalBody = createRoundedBoxGeometry({
      width: 0.86,
      height: 0.26,
      depth: 0.74,
      radius: 0.07,
      bevelSize: 0.02,
    });
    const terminalLid = createRoundedBoxGeometry({
      width: 0.80,
      height: 0.06,
      depth: 0.68,
      radius: 0.06,
      bevelSize: 0.014,
    });

    // 7. Cast bogie trunnion nose bracket
    const trunnionBody = createRoundedBoxGeometry({
      width: 0.42,
      height: 0.56,
      depth: 1.12,
      radius: 0.08,
      bevelSize: 0.024,
    });

    // 8. Forged lifting lug
    const lugShape = new THREE.Shape();
    lugShape.moveTo(-0.14, 0);
    lugShape.lineTo(0.14, 0);
    lugShape.lineTo(0.1, 0.2);
    lugShape.absarc(0, 0.2, 0.1, 0, Math.PI, false);
    lugShape.closePath();
    const lugHole = new THREE.Path();
    lugHole.absarc(0, 0.2, 0.046, 0, Math.PI * 2, true);
    lugShape.holes.push(lugHole);
    const liftingLug = new THREE.ExtrudeGeometry(lugShape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
    });
    liftingLug.center();

    return {
      statorBarrel,
      endBell,
      steppedShaft,
      pinionGear,
      coolingFin,
      terminalBody,
      terminalLid,
      trunnionBody,
      liftingLug,
    };
  }, []);

  useEffect(() => {
    return () => {
      materials.dispose();
      Object.values(geo).forEach((g) => g.dispose());
    };
  }, [materials, geo]);

  // Distribute cooling fins only where they don't intersect top terminal box or side trunnions
  const finAngles = useMemo(() => {
    const angles: number[] = [];
    const total = 28;
    for (let i = 0; i < total; i++) {
      const a = (i / total) * Math.PI * 2;
      const deg = (a * 180) / Math.PI;
      const nearTopBox = deg > 65 && deg < 115;
      const nearRightTrunnion = deg > 335 || deg < 12;
      const nearLeftTrunnion = deg > 168 && deg < 205;
      if (!nearTopBox && !nearRightTrunnion && !nearLeftTrunnion) {
        angles.push(a);
      }
    }
    return angles;
  }, []);

  const flangeBolts = useMemo(
    () => Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2),
    []
  );

  const bearingBolts = useMemo(
    () => Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    revealRef.current = Math.min(1, revealRef.current + delta * 0.65);

    if (groupRef.current) {
      const targetRotY = reducedMotion
        ? 0.56
        : 0.52 + t * 0.068 + scrollProgress * 0.85 + pointer.x * 0.08;
      const targetRotX = reducedMotion
        ? 0.22
        : 0.22 + Math.sin(t * 0.35) * 0.025 - scrollProgress * 0.26 + pointer.y * 0.045;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        0.045
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        0.045
      );

      const targetY = -scrollProgress * 0.6;
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        0.08
      );
    }

    if (rotorRef.current && !reducedMotion) {
      rotorRef.current.rotation.z = t * 0.28;
    }

    if (ringRef.current && !reducedMotion) {
      ringRef.current.rotation.z = -t * 0.05;
    }

    const camZ = 5.45 - scrollProgress * 0.6;
    const camX = reducedMotion ? 1.15 : 1.15 + Math.sin(t * 0.22) * 0.14;
    const camY = reducedMotion ? 0.68 : 0.68 + Math.cos(t * 0.18) * 0.07 - scrollProgress * 0.28;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camX, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, camY, 0.04);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camZ, 0.04);
    camera.lookAt(0.18, -0.04, 0);
  });

  return (
    <>
      <color attach="background" args={['#090B0E']} />
      <fog attach="fog" args={['#090B0E', 7.5, 16.5]} />
      <IndustrialLightingRig intensityScale={0.45 + 0.55 * 1} />

      <group ref={groupRef} position={[0.42, 0.02, 0]} rotation={[0.22, 0.52, -0.12]} scale={1.04}>
        {/* Lathe-Turned Thick-Walled Stator Frame Barrel */}
        <mesh
          geometry={geo.statorBarrel}
          rotation={[Math.PI / 2, 0, 0]}
          material={materials.castTitanium}
          castShadow
          receiveShadow
        />

        {/* Circumferential CNC-turned flange lands */}
        {[-0.82, -0.32, 0.32, 0.82].map((z, idx) => (
          <mesh
            key={idx}
            position={[0, 0, z]}
            rotation={[Math.PI / 2, 0, 0]}
            material={materials.machinedSteel}
          >
            <cylinderGeometry args={[1.345, 1.345, 0.052, 64, 1, true]} />
          </mesh>
        ))}

        {/* Tapered Beveled Cast Cooling Fins */}
        {finAngles.map((angle, i) => (
          <mesh
            key={i}
            geometry={geo.coolingFin}
            position={[Math.cos(angle) * 1.34, Math.sin(angle) * 1.34, 0]}
            rotation={[0, 0, angle]}
            material={materials.castTitanium}
            castShadow
            receiveShadow
          />
        ))}

        {/* Front & Rear Lathe-Turned End Bells + Socket-Cap Bolt Circles */}
        {[-1.22, 1.22].map((zPos, idx) => {
          const isFront = idx === 1;
          return (
            <group
              key={idx}
              position={[0, 0, zPos]}
              rotation={[isFront ? Math.PI / 2 : -Math.PI / 2, 0, 0]}
            >
              <mesh geometry={geo.endBell} material={materials.machinedSteel} castShadow receiveShadow />

              {/* Inner labyrinth bearing cover collar */}
              <mesh position={[0, 0.06, 0]} material={materials.polishedChrome}>
                <cylinderGeometry args={[0.64, 0.68, 0.09, 48]} />
              </mesh>

              {/* Outer Flange 16-Bolt Circle */}
              {flangeBolts.map((angle, bIdx) => (
                <SocketCapBolt
                  key={bIdx}
                  position={[Math.cos(angle) * 1.38, 0.1, Math.sin(angle) * 1.38]}
                  scale={1.08}
                  metalMaterial={materials.polishedChrome}
                  recessMaterial={materials.darkRecess}
                  castShadow
                />
              ))}

              {/* Bearing Retainer 8-Bolt Circle */}
              {bearingBolts.map((angle, bIdx) => (
                <HexFlangeBolt
                  key={bIdx}
                  position={[Math.cos(angle) * 0.56, 0.1, Math.sin(angle) * 0.56]}
                  scale={0.85}
                  metalMaterial={materials.polishedChrome}
                />
              ))}
            </group>
          );
        })}

        {/* Heavy Cast Bogie Mounting Trunnion Lugs + Bushing Sleeves */}
        {[-1, 1].map((side) => (
          <group key={side} position={[side * 1.46, -0.32, 0]}>
            <mesh geometry={geo.trunnionBody} material={materials.castTitanium} castShadow receiveShadow />
            {/* Pressed machined bushing sleeve */}
            <mesh
              position={[side * 0.05, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
              material={materials.machinedSteel}
              castShadow
            >
              <cylinderGeometry args={[0.2, 0.2, 0.48, 36]} />
            </mesh>
            {/* Dark chamfered bore */}
            <mesh
              position={[side * 0.05, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
              material={materials.darkRecess}
            >
              <cylinderGeometry args={[0.12, 0.12, 0.5, 28]} />
            </mesh>
            {/* Structural reinforcement gusset ribs */}
            {[-0.36, 0.36].map((zOff, gIdx) => (
              <mesh
                key={gIdx}
                position={[-side * 0.12, 0.24, zOff]}
                rotation={[0, 0, side * 0.45]}
                material={materials.castTitanium}
              >
                <boxGeometry args={[0.22, 0.36, 0.08]} />
              </mesh>
            ))}
          </group>
        ))}

        {/* Top Terminal Enclosure with Bolted Access Cover & Cable Glands */}
        <group position={[0, 1.44, 0.06]}>
          <mesh geometry={geo.terminalBody} material={materials.castTitanium} castShadow receiveShadow />
          <mesh position={[0, 0.15, 0]} geometry={geo.terminalLid} material={materials.machinedSteel} castShadow />
          {/* 4 Corner Lid Fasteners */}
          {[
            [-0.33, -0.26],
            [0.33, -0.26],
            [-0.33, 0.26],
            [0.33, 0.26],
          ].map(([bx, bz], i) => (
            <SocketCapBolt
              key={i}
              position={[bx, 0.18, bz]}
              scale={0.85}
              metalMaterial={materials.polishedChrome}
              recessMaterial={materials.darkRecess}
            />
          ))}
          {/* Machined Brass/Steel Cable Gland Bosses */}
          {[-0.18, 0.18].map((gz, i) => (
            <mesh
              key={i}
              position={[0.47, 0.02, gz]}
              rotation={[0, 0, Math.PI / 2]}
              material={materials.polishedChrome}
            >
              <cylinderGeometry args={[0.075, 0.085, 0.14, 16]} />
            </mesh>
          ))}
        </group>

        {/* Forged Lifting Eye Lugs on Shoulder */}
        {[-0.68, 0.68].map((z, i) => (
          <mesh
            key={i}
            geometry={geo.liftingLug}
            position={[0.88, 1.15, z]}
            rotation={[0, Math.PI / 2, -0.58]}
            material={materials.castTitanium}
            castShadow
          />
        ))}

        {/* Rotating Armature, Alloy Retaining Band, Stepped Shaft & Drive Pinion */}
        <group ref={rotorRef}>
          {/* Laminated rotor core */}
          <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.machinedSteel}>
            <cylinderGeometry args={[0.9, 0.9, 1.68, 48]} />
          </mesh>
          {/* Alloy-bronze end-winding retaining rings */}
          {[-0.9, 0.9].map((z, i) => (
            <mesh
              key={i}
              position={[0, 0, z]}
              rotation={[Math.PI / 2, 0, 0]}
              material={materials.alloyBronzeAccent}
            >
              <cylinderGeometry args={[0.82, 0.82, 0.16, 48]} />
            </mesh>
          ))}
          {/* Stepped CNC-turned shaft */}
          <mesh
            geometry={geo.steppedShaft}
            rotation={[Math.PI / 2, 0, 0]}
            material={materials.polishedChrome}
            castShadow
          />
          {/* Precision Involute Output Pinion Gear on Drive End */}
          <mesh
            geometry={geo.pinionGear}
            position={[0, 0, 1.7]}
            material={materials.polishedChrome}
            castShadow
            receiveShadow
          />
          {/* Rear locknut / spline collar */}
          <mesh position={[0, 0, -1.66]} rotation={[Math.PI / 2, 0, 0]} material={materials.machinedSteel}>
            <cylinderGeometry args={[0.31, 0.31, 0.14, 12]} />
          </mesh>
        </group>

        {/* Precision Engineering Datum Ring + Concentric Micro-Tick Ring */}
        <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.95, 0.005, 8, 120]} />
          <meshBasicMaterial color="#4A9DCE" transparent opacity={0.42} />
        </mesh>
        <mesh rotation={[0, 0, 0]}>
          <torusGeometry args={[2.06, 0.003, 8, 120]} />
          <meshBasicMaterial color="#D7DDE2" transparent opacity={0.18} />
        </mesh>
      </group>
    </>
  );
}
