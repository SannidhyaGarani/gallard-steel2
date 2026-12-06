import { useMemo } from 'react';
import * as THREE from 'three';
import { Environment, Lightformer } from '@react-three/drei';

export interface ProceduralSurfaceMaps {
  brushedBump: THREE.CanvasTexture | null;
  brushedRoughness: THREE.CanvasTexture | null;
  castGrainBump: THREE.CanvasTexture | null;
  castGrainRoughness: THREE.CanvasTexture | null;
  latheRadialBump: THREE.CanvasTexture | null;
}

interface CachedSurfaceCanvases {
  brushedBump: HTMLCanvasElement;
  brushedRoughness: HTMLCanvasElement;
  castGrainBump: HTMLCanvasElement;
  castGrainRoughness: HTMLCanvasElement;
  latheRadialBump: HTMLCanvasElement;
}

let cachedCanvases: CachedSurfaceCanvases | null = null;

function getOrCreateSurfaceCanvases(): CachedSurfaceCanvases | null {
  if (typeof document === 'undefined') return null;
  if (cachedCanvases) return cachedCanvases;

  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // 1. Anisotropic brushed metal
  const brushedBump = document.createElement('canvas');
  brushedBump.width = 512;
  brushedBump.height = 512;
  const bCtx = brushedBump.getContext('2d');
  if (bCtx) {
    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y++) {
      const base = 112 + Math.floor(rand() * 36);
      bCtx.fillStyle = `rgb(${base},${base},${base})`;
      bCtx.fillRect(0, y, 512, 1);
    }
    for (let i = 0; i < 420; i++) {
      const y = Math.floor(rand() * 512);
      const x = Math.floor(rand() * 512);
      const len = 24 + Math.floor(rand() * 140);
      const v = 90 + Math.floor(rand() * 75);
      bCtx.fillStyle = `rgba(${v},${v},${v},0.35)`;
      bCtx.fillRect(x, y, len, 1);
    }
  }

  const brushedRoughness = document.createElement('canvas');
  brushedRoughness.width = 256;
  brushedRoughness.height = 256;
  const brCtx = brushedRoughness.getContext('2d');
  if (brCtx) {
    brCtx.fillStyle = '#B8B8B8';
    brCtx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      const v = 155 + Math.floor(rand() * 60);
      brCtx.fillStyle = `rgb(${v},${v},${v})`;
      brCtx.fillRect(0, y, 256, 1);
    }
  }

  // 2. Shot-blasted sand-cast S.G. Iron / Grey Cast Iron micro-pitting
  const castGrainBump = document.createElement('canvas');
  castGrainBump.width = 512;
  castGrainBump.height = 512;
  const cCtx = castGrainBump.getContext('2d');

  const castGrainRoughness = document.createElement('canvas');
  castGrainRoughness.width = 512;
  castGrainRoughness.height = 512;
  const crCtx = castGrainRoughness.getContext('2d');

  if (cCtx && crCtx) {
    cCtx.fillStyle = '#7F7F7F';
    cCtx.fillRect(0, 0, 512, 512);
    crCtx.fillStyle = '#CFCFCF';
    crCtx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 18000; i++) {
      const x = Math.floor(rand() * 512);
      const y = Math.floor(rand() * 512);
      const size = rand() > 0.85 ? 2 : 1;
      const v = 78 + Math.floor(rand() * 102);
      cCtx.fillStyle = `rgb(${v},${v},${v})`;
      cCtx.fillRect(x, y, size, size);

      const rv = 175 + Math.floor(rand() * 75);
      crCtx.fillStyle = `rgb(${rv},${rv},${rv})`;
      crCtx.fillRect(x, y, size, size);
    }
  }

  // 3. Concentric CNC lathe-turned grooves
  const latheRadialBump = document.createElement('canvas');
  latheRadialBump.width = 512;
  latheRadialBump.height = 512;
  const lCtx = latheRadialBump.getContext('2d');
  if (lCtx) {
    lCtx.fillStyle = '#808080';
    lCtx.fillRect(0, 0, 512, 512);
    for (let r = 250; r > 4; r -= 2) {
      const v = 105 + Math.floor(rand() * 50);
      lCtx.strokeStyle = `rgb(${v},${v},${v})`;
      lCtx.lineWidth = 1.1;
      lCtx.beginPath();
      lCtx.arc(256, 256, r, 0, Math.PI * 2);
      lCtx.stroke();
    }
  }

  cachedCanvases = {
    brushedBump,
    brushedRoughness,
    castGrainBump,
    castGrainRoughness,
    latheRadialBump,
  };
  return cachedCanvases;
}

/**
 * Generates deterministic high-frequency industrial PBR surface maps
 * backed by module-cached canvases so each WebGL context binds its own textures cleanly.
 */
export function useIndustrialSurfaceMaps(): ProceduralSurfaceMaps {
  return useMemo(() => {
    const canvases = getOrCreateSurfaceCanvases();
    if (!canvases) {
      return {
        brushedBump: null,
        brushedRoughness: null,
        castGrainBump: null,
        castGrainRoughness: null,
        latheRadialBump: null,
      };
    }

    const wrapRepeat = (canvas: HTMLCanvasElement, rx: number, ry: number) => {
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(rx, ry);
      return tex;
    };

    const latheRadialBump = new THREE.CanvasTexture(canvases.latheRadialBump);
    latheRadialBump.wrapS = THREE.ClampToEdgeWrapping;
    latheRadialBump.wrapT = THREE.ClampToEdgeWrapping;

    return {
      brushedBump: wrapRepeat(canvases.brushedBump, 3, 3),
      brushedRoughness: wrapRepeat(canvases.brushedRoughness, 3, 3),
      castGrainBump: wrapRepeat(canvases.castGrainBump, 5, 5),
      castGrainRoughness: wrapRepeat(canvases.castGrainRoughness, 5, 5),
      latheRadialBump,
    };
  }, []);
}

export interface EngineeringMaterialSet {
  castTitanium: THREE.MeshPhysicalMaterial;
  machinedSteel: THREE.MeshPhysicalMaterial;
  polishedChrome: THREE.MeshPhysicalMaterial;
  darkRecess: THREE.MeshStandardMaterial;
  alloyBronzeAccent: THREE.MeshPhysicalMaterial;
  precisionBlueAccent: THREE.MeshStandardMaterial;
  dispose: () => void;
}

export function createEngineeringMaterials(
  maps: ProceduralSurfaceMaps,
  options?: {
    transparent?: boolean;
    opacity?: number;
    clippingPlanes?: THREE.Plane[];
  }
): EngineeringMaterialSet {
  const transparent = options?.transparent ?? false;
  const opacity = options?.opacity ?? 1;
  const clippingPlanes = options?.clippingPlanes ?? [];

  // Sand-cast S.G. Iron / dark gunmetal housing body
  const castTitanium = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#28313B'),
    metalness: 0.84,
    roughness: 0.48,
    bumpMap: maps.castGrainBump,
    bumpScale: 0.014,
    roughnessMap: maps.castGrainRoughness,
    clearcoat: 0.08,
    clearcoatRoughness: 0.6,
    envMapIntensity: 1.3,
    transparent,
    opacity,
    clippingPlanes,
    clipShadows: true,
  });

  // CNC-milled & brushed steel mounting flanges, collars, and sleeves
  const machinedSteel = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#AEB8C2'),
    metalness: 0.94,
    roughness: 0.24,
    bumpMap: maps.brushedBump,
    bumpScale: 0.005,
    roughnessMap: maps.brushedRoughness,
    anisotropy: 0.65,
    anisotropyRotation: 0,
    clearcoat: 0.14,
    clearcoatRoughness: 0.3,
    envMapIntensity: 1.45,
    transparent,
    opacity,
    clippingPlanes,
    clipShadows: true,
  });

  // Ground bearing races, shafts, chamfers, and socket bolts
  const polishedChrome = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#DCE2E8'),
    metalness: 0.98,
    roughness: 0.12,
    bumpMap: maps.brushedBump,
    bumpScale: 0.002,
    anisotropy: 0.8,
    clearcoat: 0.2,
    clearcoatRoughness: 0.18,
    envMapIntensity: 1.65,
    transparent,
    opacity,
    clippingPlanes,
    clipShadows: true,
  });

  // Deep oxidized black-oxide / internal bore recesses
  const darkRecess = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#10141A'),
    metalness: 0.72,
    roughness: 0.56,
    bumpMap: maps.castGrainBump,
    bumpScale: 0.008,
    envMapIntensity: 0.9,
    transparent,
    opacity,
    clippingPlanes,
    clipShadows: true,
  });

  // Subtle heat-treated alloy / copper-bronze retaining band (for traction motor internals)
  const alloyBronzeAccent = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#8A6E56'),
    metalness: 0.9,
    roughness: 0.28,
    bumpMap: maps.brushedBump,
    bumpScale: 0.004,
    envMapIntensity: 1.35,
    transparent,
    opacity,
    clippingPlanes,
    clipShadows: true,
  });

  // Restrained precision electric-blue anodized / datum accent
  const precisionBlueAccent = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#4A9DCE'),
    metalness: 0.65,
    roughness: 0.25,
    emissive: new THREE.Color('#4A9DCE'),
    emissiveIntensity: 0.4,
    transparent,
    opacity,
    clippingPlanes,
  });

  return {
    castTitanium,
    machinedSteel,
    polishedChrome,
    darkRecess,
    alloyBronzeAccent,
    precisionBlueAccent,
    dispose: () => {
      castTitanium.dispose();
      machinedSteel.dispose();
      polishedChrome.dispose();
      darkRecess.dispose();
      alloyBronzeAccent.dispose();
      precisionBlueAccent.dispose();
      maps.brushedBump?.dispose();
      maps.brushedRoughness?.dispose();
      maps.castGrainBump?.dispose();
      maps.castGrainRoughness?.dispose();
      maps.latheRadialBump?.dispose();
    },
  };
}

/**
 * Legacy helper kept for compatibility if anything imports useBrushedMetalTexture
 */
export function useBrushedMetalTexture(): THREE.CanvasTexture | null {
  const { brushedBump } = useIndustrialSurfaceMaps();
  return brushedBump;
}

export function IndustrialLightingRig({ intensityScale = 1 }: { intensityScale?: number }) {
  return (
    <>
      <ambientLight intensity={0.18 * intensityScale} color="#9BB0C2" />

      {/* Crisp upper-right key light casting sharp industrial shadows */}
      <directionalLight
        position={[5.5, 7.5, 5.5]}
        intensity={2.6 * intensityScale}
        color="#F0F5FA"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0004}
      />

      {/* Cool silver fill light from camera-left */}
      <directionalLight
        position={[-6, 2.5, 4.5]}
        intensity={1.1 * intensityScale}
        color="#BCC8D4"
      />

      {/* Restrained precision electric-blue grazing rim spotlight */}
      <spotLight
        position={[-5.5, 4.2, -5.2]}
        angle={0.5}
        penumbra={0.85}
        intensity={5.5 * intensityScale}
        color="#4A9DCE"
      />

      {/* Secondary warm-neutral under-rim bounce to sculpt undersides */}
      <pointLight
        position={[2.5, -3.5, 3.2]}
        intensity={1.3 * intensityScale}
        color="#7EA6C2"
      />

      {/* Overhead specular catchlight */}
      <directionalLight
        position={[0, 8, -2]}
        intensity={1.25 * intensityScale}
        color="#DCE4EC"
      />

      {/* Multi-strip aerospace/automotive studio softbox environment */}
      <Environment resolution={512}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          {/* Main overhead softbox strip */}
          <Lightformer
            form="rect"
            intensity={4.2}
            color="#F4F8FC"
            scale={[14, 2.4, 1]}
            position={[0, 6.5, -1]}
          />
          {/* Narrow bright specular highlight ribbon */}
          <Lightformer
            form="rect"
            intensity={6.5}
            color="#FFFFFF"
            scale={[12, 0.55, 1]}
            position={[1.5, 5.2, 2.5]}
          />
          {/* Left precision blue rim strip */}
          <Lightformer
            form="rect"
            intensity={3.6}
            color="#4A9DCE"
            scale={[10, 1.8, 1]}
            position={[-7, 1.5, -1]}
            rotation={[0, Math.PI / 2, 0]}
          />
          {/* Right cool brushed-steel bounce */}
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#D7DDE2"
            scale={[8, 2.6, 1]}
            position={[7, 1.2, 1.5]}
            rotation={[0, -Math.PI / 2, 0]}
          />
          {/* Subtle ring catchlight for curved chamfers */}
          <Lightformer
            form="ring"
            intensity={1.9}
            color="#A8C3D8"
            scale={[6.5, 6.5, 1]}
            position={[0, -5.5, 1]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          {/* Rear horizon strip */}
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#5C7A94"
            scale={[16, 1.4, 1]}
            position={[0, 0.8, -8]}
          />
        </group>
      </Environment>
    </>
  );
}
