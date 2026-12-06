import { Component, Suspense, useEffect, useState, type ReactNode } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { useInView } from '../../hooks/useInView';

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

interface SceneWrapperProps {
  children: ReactNode;
  camera?: { position: [number, number, number]; fov?: number };
  className?: string;
  fallback?: ReactNode;
  dpr?: [number, number];
}

export function DefaultWebGLFallback({ label = 'PRECISION ENGINEERING ASSEMBLY' }: { label?: string }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-graphite blueprint-grid">
      <div className="relative flex flex-col items-center justify-center p-8 text-center">
        <svg
          viewBox="0 0 240 240"
          className="h-56 w-56 text-precision/70"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="120" cy="120" r="96" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="4 4" />
          <circle cx="120" cy="120" r="72" stroke="#D7DDE2" strokeOpacity="0.45" strokeWidth="1.5" />
          <circle cx="120" cy="120" r="38" stroke="#4A9DCE" strokeWidth="1.5" />
          <line x1="120" y1="12" x2="120" y2="228" stroke="#4A9DCE" strokeOpacity="0.25" />
          <line x1="12" y1="120" x2="228" y2="120" stroke="#4A9DCE" strokeOpacity="0.25" />
          <rect x="98" y="34" width="44" height="14" stroke="#D7DDE2" strokeOpacity="0.5" />
          <rect x="98" y="192" width="44" height="14" stroke="#D7DDE2" strokeOpacity="0.5" />
        </svg>
        <span className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
          {label}
        </span>
      </div>
    </div>
  );
}

export function SceneWrapper({
  children,
  camera = { position: [0, 0.8, 5.2], fov: 36 },
  className = 'h-full w-full',
  fallback,
  dpr = [1, 2],
}: SceneWrapperProps) {
  const { ref, isInView } = useInView<HTMLDivElement>({
    rootMargin: '220px 0px',
    threshold: 0.01,
  });
  const [webGLSupported, setWebGLSupported] = useState<boolean>(true);

  useEffect(() => {
    setWebGLSupported(detectWebGLSupport());
  }, []);

  const fallbackNode = fallback ?? <DefaultWebGLFallback />;

  if (!webGLSupported) {
    return (
      <div ref={ref} className={className}>
        {fallbackNode}
      </div>
    );
  }

  return (
    <div ref={ref} className={className}>
      <CanvasErrorBoundary fallback={fallbackNode}>
        <Canvas
          dpr={dpr}
          frameloop={isInView ? 'always' : 'never'}
          camera={{ position: camera.position, fov: camera.fov ?? 36, near: 0.1, far: 100 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.12,
          }}
          onCreated={({ gl }) => {
            gl.localClippingEnabled = true;
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
            });
          }}
          shadows="soft"
        >
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
