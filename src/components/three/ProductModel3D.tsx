import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import type { ProductGeometryVariant } from '../../data/products';
import {
  IndustrialLightingRig,
  createEngineeringMaterials,
  useIndustrialSurfaceMaps,
} from './EngineeringMaterials';
import {
  HexFlangeBolt,
  SocketCapBolt,
  createCoolingFinGeometry,
  createGearGeometry,
  createLatheProfileGeometry,
  createRoundedBoxGeometry,
} from './PrecisionGeometry';

interface ProductModel3DProps {
  variant: ProductGeometryVariant;
  reducedMotion: boolean;
}

export function ProductModel3D({ variant, reducedMotion }: ProductModel3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const transitionRef = useRef(0.82);
  const surfaceMaps = useIndustrialSurfaceMaps();

  const materials = useMemo(
    () => createEngineeringMaterials(surfaceMaps),
    [surfaceMaps]
  );

  // Build authentic CAD-level procedural geometries for all 8 portfolio products
  const geometries = useMemo(() => {
    // 1. BOSS: Thick-walled lathe-turned stepped flanged mounting hub
    const bossProfile = createLatheProfileGeometry(
      [
        [0.34, -0.34],
        [1.10, -0.34],
        [1.14, -0.30],
        [1.14, -0.02],
        [1.10, 0.02],
        [0.74, 0.04],
        [0.70, 0.08],
        [0.70, 0.62],
        [0.64, 0.68],
        [0.38, 0.68],
        [0.34, 0.64],
        [0.34, -0.34],
      ],
      64
    );

    // 2. OIL GUARD RING SEGMENT: Two 160° split segments with machined inner labyrinth seal teeth
    const oilGuardSegment = createLatheProfileGeometry(
      [
        [0.76, -0.18],
        [0.76, -0.13],
        [0.82, -0.11],
        [0.82, -0.05],
        [0.75, -0.03],
        [0.75, 0.03],
        [0.82, 0.05],
        [0.82, 0.11],
        [0.76, 0.13],
        [0.76, 0.18],
        [1.12, 0.18],
        [1.16, 0.14],
        [1.16, -0.14],
        [1.12, -0.18],
        [0.76, -0.18],
      ],
      56,
      0.16,
      Math.PI * 0.84
    );

    // 3. CONTROL ARM: Sculpted beveled A-frame cast arm with internal weight-reduction pocket
    const armShape = new THREE.Shape();
    armShape.moveTo(-0.82, 0.92);
    armShape.quadraticCurveTo(-0.55, 0.15, -0.26, -0.78);
    armShape.quadraticCurveTo(0, -1.04, 0.26, -0.78);
    armShape.quadraticCurveTo(0.55, 0.15, 0.82, 0.92);
    armShape.quadraticCurveTo(0.86, 1.08, 0.66, 1.08);
    armShape.lineTo(0.48, 1.04);
    armShape.quadraticCurveTo(0, 0.62, -0.48, 1.04);
    armShape.lineTo(-0.66, 1.08);
    armShape.quadraticCurveTo(-0.86, 1.08, -0.82, 0.92);

    const pocket = new THREE.Path();
    pocket.moveTo(-0.34, 0.42);
    pocket.lineTo(0.34, 0.42);
    pocket.lineTo(0.08, -0.34);
    pocket.lineTo(-0.08, -0.34);
    pocket.closePath();
    armShape.holes.push(pocket);

    const controlArmBody = new THREE.ExtrudeGeometry(armShape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.028,
      bevelSegments: 3,
      curveSegments: 24,
    });
    controlArmBody.center();

    // 4. GEAR CASES: Rounded split housing, perimeter flange, and stepped bearing bores
    const gearCaseHalf = createRoundedBoxGeometry({
      width: 1.56,
      height: 0.58,
      depth: 0.98,
      radius: 0.14,
      bevelSize: 0.03,
    });
    const gearCaseSplitFlange = createRoundedBoxGeometry({
      width: 1.76,
      height: 0.09,
      depth: 1.16,
      radius: 0.14,
      bevelSize: 0.016,
    });
    const gearCaseBoreBoss = createLatheProfileGeometry(
      [
        [0.24, -0.62],
        [0.44, -0.62],
        [0.48, -0.58],
        [0.48, 0.58],
        [0.44, 0.62],
        [0.24, 0.62],
        [0.24, -0.62],
      ],
      48
    );
    const gearCasePinion = createGearGeometry({
      teeth: 16,
      outerRadius: 0.34,
      rootRadius: 0.26,
      boreRadius: 0.12,
      depth: 0.22,
      bevelSize: 0.012,
    });

    // 5. ROTOR RING: Precision lathe-turned stepped retaining ring
    const rotorRingBody = createLatheProfileGeometry(
      [
        [0.84, -0.22],
        [1.22, -0.22],
        [1.26, -0.18],
        [1.26, 0.18],
        [1.22, 0.22],
        [0.98, 0.22],
        [0.95, 0.16],
        [0.95, 0.06],
        [0.84, 0.04],
        [0.84, -0.22],
      ],
      72
    );

    // 6. MAGNET FRAME: Heavy octagonal/cylindrical yoke with stepped spigots & internal pole pads
    const magnetFrameBarrel = createLatheProfileGeometry(
      [
        [0.88, -0.78],
        [1.12, -0.78],
        [1.16, -0.74],
        [1.16, -0.64],
        [1.10, -0.60],
        [1.10, 0.60],
        [1.16, 0.64],
        [1.16, 0.74],
        [1.12, 0.78],
        [0.88, 0.78],
        [0.88, 0.70],
        [0.84, 0.66],
        [0.84, -0.66],
        [0.88, -0.70],
        [0.88, -0.78],
      ],
      64
    );

    // 7. SUSPENSION TUBE: Thick-walled stepped tube + forged clevis eyes
    const suspensionTubeBarrel = createLatheProfileGeometry(
      [
        [0.16, -1.04],
        [0.34, -1.04],
        [0.37, -1.0],
        [0.37, -0.76],
        [0.30, -0.72],
        [0.30, -0.24],
        [0.36, -0.20],
        [0.36, 0.20],
        [0.30, 0.24],
        [0.30, 0.72],
        [0.37, 0.76],
        [0.37, 1.0],
        [0.34, 1.04],
        [0.16, 1.04],
        [0.16, -1.04],
      ],
      48
    );
    const clevisEye = createLatheProfileGeometry(
      [
        [0.18, -0.18],
        [0.36, -0.18],
        [0.40, -0.14],
        [0.40, 0.14],
        [0.36, 0.18],
        [0.18, 0.18],
        [0.18, -0.18],
      ],
      40
    );

    // 8. STATOR FRAME: Thick-walled ribbed frame + cooling fins + terminal enclosure
    const statorFrameBarrel = createLatheProfileGeometry(
      [
        [0.84, -0.86],
        [1.06, -0.86],
        [1.10, -0.82],
        [1.10, 0.82],
        [1.06, 0.86],
        [0.84, 0.86],
        [0.84, 0.78],
        [0.78, 0.74],
        [0.78, -0.74],
        [0.84, -0.78],
        [0.84, -0.86],
      ],
      64
    );
    const statorCoolingFin = createCoolingFinGeometry({
      radialHeight: 0.13,
      baseThickness: 0.036,
      tipThickness: 0.016,
      length: 1.44,
    });
    const statorTerminalBox = createRoundedBoxGeometry({
      width: 0.56,
      height: 0.22,
      depth: 0.52,
      radius: 0.06,
      bevelSize: 0.016,
    });

    return {
      bossProfile,
      oilGuardSegment,
      controlArmBody,
      gearCaseHalf,
      gearCaseSplitFlange,
      gearCaseBoreBoss,
      gearCasePinion,
      rotorRingBody,
      magnetFrameBarrel,
      suspensionTubeBarrel,
      clevisEye,
      statorFrameBarrel,
      statorCoolingFin,
      statorTerminalBox,
    };
  }, []);

  useEffect(() => {
    return () => {
      materials.dispose();
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [materials, geometries]);

  // Smooth entrance scale/turn on variant change
  useEffect(() => {
    transitionRef.current = 0.84;
  }, [variant]);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    transitionRef.current = THREE.MathUtils.lerp(transitionRef.current, 1, 0.12);
    rootRef.current.scale.setScalar(transitionRef.current);

    if (!reducedMotion) {
      rootRef.current.rotation.y += delta * 0.22;
      rootRef.current.position.y = 0.05 + Math.sin(state.clock.getElapsedTime() * 0.9) * 0.03;
    }
  });

  const statorFinAngles = useMemo(() => {
    const list: number[] = [];
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2;
      const deg = (a * 180) / Math.PI;
      if (!(deg > 65 && deg < 115) && !(deg > 235 && deg < 305)) {
        list.push(a);
      }
    }
    return list;
  }, []);

  return (
    <>
      <color attach="background" args={['#0B0E12']} />
      <IndustrialLightingRig />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.055}
        autoRotate={false}
        minPolarAngle={Math.PI * 0.22}
        maxPolarAngle={Math.PI * 0.72}
      />

      <group ref={rootRef} position={[0, 0.05, 0]}>
        {variant === 'boss' && (
          <group rotation={[0.32, 0.25, 0]}>
            <mesh geometry={geometries.bossProfile} material={materials.machinedSteel} castShadow receiveShadow />
            {/* Dark chamfered central bore & machined keyway */}
            <mesh position={[0, 0.17, 0]} material={materials.darkRecess}>
              <cylinderGeometry args={[0.345, 0.345, 1.03, 36, 1, true]} />
            </mesh>
            <mesh position={[0.34, 0.17, 0]} material={materials.darkRecess}>
              <boxGeometry args={[0.07, 1.02, 0.11]} />
            </mesh>
            {/* Polished bearing collar land */}
            <mesh position={[0, 0.56, 0]} material={materials.polishedChrome}>
              <cylinderGeometry args={[0.708, 0.708, 0.18, 48, 1, true]} />
            </mesh>
            {/* 8 Socket Cap Bolts around flange */}
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i / 8) * Math.PI * 2;
              return (
                <SocketCapBolt
                  key={i}
                  position={[Math.cos(a) * 0.92, 0.02, Math.sin(a) * 0.92]}
                  scale={1.15}
                  metalMaterial={materials.polishedChrome}
                  recessMaterial={materials.darkRecess}
                  castShadow
                />
              );
            })}
          </group>
        )}

        {variant === 'oil-guard-ring' && (
          <group rotation={[0.58, 0.22, 0.12]}>
            {[0, Math.PI].map((rot, idx) => (
              <group key={idx} rotation={[0, rot, 0]}>
                <mesh
                  geometry={geometries.oilGuardSegment}
                  material={materials.machinedSteel}
                  castShadow
                  receiveShadow
                />
                {/* Split joint clamping lugs at both ends of segment */}
                {[0.16, Math.PI * 0.84 + 0.16].map((edgeAngle, lIdx) => (
                  <group
                    key={lIdx}
                    position={[Math.sin(edgeAngle) * 1.04, 0, Math.cos(edgeAngle) * 1.04]}
                    rotation={[0, edgeAngle, 0]}
                  >
                    <mesh material={materials.castTitanium} castShadow>
                      <boxGeometry args={[0.16, 0.34, 0.24]} />
                    </mesh>
                    <SocketCapBolt
                      position={[0, 0.17, 0]}
                      scale={0.85}
                      metalMaterial={materials.polishedChrome}
                      recessMaterial={materials.darkRecess}
                    />
                  </group>
                ))}
              </group>
            ))}
          </group>
        )}

        {variant === 'control-arm' && (
          <group rotation={[0.55, 0.3, -0.08]}>
            {/* Sculpted beveled A-frame cast arm */}
            <mesh
              geometry={geometries.controlArmBody}
              rotation={[-Math.PI / 2, 0, 0]}
              material={materials.castTitanium}
              castShadow
              receiveShadow
            />
            {/* Ball joint machined housing at apex */}
            <group position={[0, 0.04, -0.84]}>
              <mesh material={materials.machinedSteel} castShadow>
                <cylinderGeometry args={[0.3, 0.32, 0.38, 36]} />
              </mesh>
              <mesh position={[0, 0.02, 0]} material={materials.polishedChrome}>
                <cylinderGeometry args={[0.24, 0.24, 0.42, 32]} />
              </mesh>
              <mesh position={[0, 0.02, 0]} material={materials.darkRecess}>
                <cylinderGeometry args={[0.15, 0.15, 0.44, 24]} />
              </mesh>
            </group>
            {/* Twin CNC-bored chassis bushing sleeves */}
            {[-0.68, 0.68].map((x, idx) => (
              <group key={idx} position={[x, 0, 0.96]}>
                <mesh rotation={[0, 0, Math.PI / 2]} material={materials.machinedSteel} castShadow>
                  <cylinderGeometry args={[0.24, 0.24, 0.46, 36]} />
                </mesh>
                <mesh rotation={[0, 0, Math.PI / 2]} material={materials.polishedChrome}>
                  <cylinderGeometry args={[0.18, 0.18, 0.5, 32]} />
                </mesh>
                <mesh rotation={[0, 0, Math.PI / 2]} material={materials.darkRecess}>
                  <cylinderGeometry args={[0.11, 0.11, 0.52, 24]} />
                </mesh>
              </group>
            ))}
          </group>
        )}

        {variant === 'gear-case' && (
          <group rotation={[0.28, 0.48, 0]}>
            {/* Upper & Lower Cast Housing Halves */}
            <mesh position={[0, 0.32, 0]} geometry={geometries.gearCaseHalf} material={materials.castTitanium} castShadow receiveShadow />
            <mesh position={[0, -0.32, 0]} geometry={geometries.gearCaseHalf} material={materials.castTitanium} castShadow receiveShadow />

            {/* Machined Horizontal Split-Line Bolting Flange */}
            <mesh geometry={geometries.gearCaseSplitFlange} material={materials.machinedSteel} castShadow />

            {/* Split Flange Hex Bolts along sides */}
            {[-0.62, -0.22, 0.22, 0.62].map((bx, i) => (
              <group key={i}>
                <HexFlangeBolt position={[bx, 0.045, 0.52]} scale={0.8} metalMaterial={materials.polishedChrome} />
                <HexFlangeBolt position={[bx, 0.045, -0.52]} scale={0.8} metalMaterial={materials.polishedChrome} />
              </group>
            ))}

            {/* Twin Offset Stepped Bearing Bores + Visible Involute Gear */}
            {[-0.36, 0.36].map((x, idx) => (
              <group key={idx} position={[x, idx === 0 ? 0.08 : -0.08, 0]}>
                <mesh
                  geometry={geometries.gearCaseBoreBoss}
                  rotation={[Math.PI / 2, 0, 0]}
                  material={materials.machinedSteel}
                  castShadow
                />
                <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.darkRecess}>
                  <cylinderGeometry args={[0.24, 0.24, 1.26, 32]} />
                </mesh>
                {idx === 0 && (
                  <mesh
                    geometry={geometries.gearCasePinion}
                    position={[0, 0, 0.52]}
                    material={materials.polishedChrome}
                  />
                )}
              </group>
            ))}

            {/* Heavy Cast Mounting Feet */}
            {[-0.58, 0.58].map((x, idx) => (
              <mesh key={idx} position={[x, -0.66, 0]} material={materials.castTitanium} castShadow>
                <boxGeometry args={[0.38, 0.14, 1.26]} />
              </mesh>
            ))}
          </group>
        )}

        {variant === 'rotor-ring' && (
          <group rotation={[0.56, 0.22, 0]}>
            <mesh geometry={geometries.rotorRingBody} material={materials.machinedSteel} castShadow receiveShadow />
            <mesh material={materials.polishedChrome}>
              <cylinderGeometry args={[1.262, 1.262, 0.24, 64, 1, true]} />
            </mesh>
            {/* 16 Precision Axial Balance & Fastener Pockets */}
            {Array.from({ length: 16 }, (_, i) => {
              const a = (i / 16) * Math.PI * 2;
              return (
                <mesh
                  key={i}
                  position={[Math.cos(a) * 1.1, 0, Math.sin(a) * 1.1]}
                  material={materials.darkRecess}
                >
                  <cylinderGeometry args={[0.048, 0.048, 0.45, 20]} />
                </mesh>
              );
            })}
          </group>
        )}

        {variant === 'magnet-frame' && (
          <group rotation={[0.3, 0.38, 0]}>
            <mesh
              geometry={geometries.magnetFrameBarrel}
              rotation={[Math.PI / 2, 0, 0]}
              material={materials.castTitanium}
              castShadow
              receiveShadow
            />
            {/* Machined End Spigot Rings */}
            {[-0.75, 0.75].map((z, idx) => (
              <mesh key={idx} position={[0, 0, z]} rotation={[Math.PI / 2, 0, 0]} material={materials.machinedSteel}>
                <cylinderGeometry args={[1.165, 1.165, 0.11, 64, 1, true]} />
              </mesh>
            ))}
            {/* 6 Internal Magnetic Pole-Shoe Pads + Exterior Pole Bolts */}
            {Array.from({ length: 6 }, (_, i) => {
              const a = (i / 6) * Math.PI * 2;
              return (
                <group key={i}>
                  <mesh
                    position={[Math.cos(a) * 0.79, Math.sin(a) * 0.79, 0]}
                    rotation={[0, 0, a]}
                    material={materials.machinedSteel}
                  >
                    <boxGeometry args={[0.14, 0.34, 1.14]} />
                  </mesh>
                  <mesh
                    position={[Math.cos(a) * 0.73, Math.sin(a) * 0.73, 0]}
                    rotation={[0, 0, a]}
                    material={materials.alloyBronzeAccent}
                  >
                    <boxGeometry args={[0.04, 0.38, 1.18]} />
                  </mesh>
                  {[-0.36, 0.36].map((bz, bIdx) => (
                    <HexFlangeBolt
                      key={bIdx}
                      position={[Math.cos(a) * 1.1, Math.sin(a) * 1.1, bz]}
                      rotation={[0, 0, a - Math.PI / 2]}
                      scale={0.85}
                      metalMaterial={materials.polishedChrome}
                    />
                  ))}
                </group>
              );
            })}
          </group>
        )}

        {variant === 'suspension-tube' && (
          <group rotation={[0.3, 0.24, -0.32]}>
            <mesh
              geometry={geometries.suspensionTubeBarrel}
              rotation={[0, 0, Math.PI / 2]}
              material={materials.castTitanium}
              castShadow
              receiveShadow
            />
            {/* Machined collar lands */}
            {[-0.88, 0, 0.88].map((x, idx) => (
              <mesh
                key={idx}
                position={[x, 0, 0]}
                rotation={[0, 0, Math.PI / 2]}
                material={materials.machinedSteel}
              >
                <cylinderGeometry args={[0.375, 0.375, 0.24, 48, 1, true]} />
              </mesh>
            ))}
            {/* Forged Clevis Eye End Fittings + Bronze/Steel Bushings */}
            {[-1.18, 1.18].map((x, idx) => (
              <group key={idx} position={[x, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <mesh geometry={geometries.clevisEye} material={materials.machinedSteel} castShadow />
                <mesh material={materials.alloyBronzeAccent}>
                  <cylinderGeometry args={[0.185, 0.185, 0.39, 32]} />
                </mesh>
                <mesh material={materials.darkRecess}>
                  <cylinderGeometry args={[0.125, 0.125, 0.41, 24]} />
                </mesh>
              </group>
            ))}
          </group>
        )}

        {variant === 'stator-frame' && (
          <group rotation={[0.3, 0.42, 0]}>
            <mesh
              geometry={geometries.statorFrameBarrel}
              rotation={[Math.PI / 2, 0, 0]}
              material={materials.castTitanium}
              castShadow
              receiveShadow
            />
            {/* Internal Laminated Stator Core Teeth */}
            {Array.from({ length: 24 }, (_, i) => {
              const a = (i / 24) * Math.PI * 2;
              return (
                <mesh
                  key={i}
                  position={[Math.cos(a) * 0.77, Math.sin(a) * 0.77, 0]}
                  rotation={[0, 0, a]}
                  material={materials.machinedSteel}
                >
                  <boxGeometry args={[0.07, 0.045, 1.38]} />
                </mesh>
              );
            })}
            {/* 22 Tapered Cast Cooling Fins */}
            {statorFinAngles.map((angle, i) => (
              <mesh
                key={i}
                geometry={geometries.statorCoolingFin}
                position={[Math.cos(angle) * 1.14, Math.sin(angle) * 1.14, 0]}
                rotation={[0, 0, angle]}
                material={materials.castTitanium}
                castShadow
              />
            ))}
            {/* Machined End Spigots + Mounting Bolt Circle */}
            {[-0.84, 0.84].map((z, idx) => (
              <group key={idx} position={[0, 0, z]}>
                <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.machinedSteel}>
                  <cylinderGeometry args={[1.18, 1.18, 0.1, 64]} />
                </mesh>
                {Array.from({ length: 12 }, (_, bIdx) => {
                  const ba = (bIdx / 12) * Math.PI * 2;
                  return (
                    <SocketCapBolt
                      key={bIdx}
                      position={[Math.cos(ba) * 1.08, Math.sin(ba) * 1.08, idx === 1 ? 0.05 : -0.05]}
                      rotation={[idx === 1 ? Math.PI / 2 : -Math.PI / 2, 0, 0]}
                      scale={0.75}
                      metalMaterial={materials.polishedChrome}
                      recessMaterial={materials.darkRecess}
                    />
                  );
                })}
              </group>
            ))}
            {/* Top Terminal Enclosure */}
            <mesh position={[0, 1.16, 0]} geometry={geometries.statorTerminalBox} material={materials.machinedSteel} castShadow />
            {/* Cast Base Mounting Feet */}
            {[-0.92, 0.92].map((x, idx) => (
              <mesh key={idx} position={[x, -1.04, 0]} material={materials.castTitanium} castShadow>
                <boxGeometry args={[0.32, 0.18, 1.52]} />
              </mesh>
            ))}
          </group>
        )}
      </group>

      {/* Studio Contact Shadows + Matte Inspection Turntable */}
      <ContactShadows
        position={[0, -1.31, 0]}
        opacity={0.62}
        scale={6.5}
        blur={2.1}
        far={3.2}
        color="#000000"
      />
      <mesh position={[0, -1.32, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.58, 0.005, 8, 120]} />
        <meshBasicMaterial color="#4A9DCE" transparent opacity={0.38} />
      </mesh>
      <mesh position={[0, -1.33, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[1.65, 64]} />
        <meshStandardMaterial color="#0D1117" metalness={0.5} roughness={0.65} />
      </mesh>
    </>
  );
}
