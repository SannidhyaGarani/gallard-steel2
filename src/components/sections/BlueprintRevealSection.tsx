import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SceneWrapper, DefaultWebGLFallback } from '../three/SceneWrapper';
import { BlueprintComponent } from '../three/BlueprintComponent';

gsap.registerPlugin(ScrollTrigger);

export function BlueprintRevealSection() {
  const containerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const triggerEl = triggerRef.current;
    if (!triggerEl) return;

    if (reducedMotion) {
      setProgress(1);
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: triggerEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const activeStageIndex = progress < 0.34 ? 0 : progress < 0.72 ? 1 : 2;
  const percentDisplay = Math.round(progress * 100)
    .toString()
    .padStart(3, '0');

  return (
    <section
      id="blueprint"
      ref={containerRef}
      aria-label="Blueprint to Reality — Engineering Transformation"
      className="relative border-t border-silver/10 bg-graphite"
    >
      {/* Tall scroll runway driving sticky 3D transformation */}
      <div ref={triggerRef} className="relative min-h-[190vh] lg:min-h-[220vh]">
        <div className="sticky top-0 flex min-h-screen w-full items-center overflow-hidden py-20">
          <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-75" />

          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 lg:px-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Left Narrative & Live Progress Readout */}
              <div className="lg:col-span-5">
                <div className="mb-4 flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-7 bg-precision" />
                  <span className="tech-label text-precision">
                    {siteContent.blueprint.eyebrow}
                  </span>
                </div>

                <h2 className="font-display text-3xl font-semibold tracking-editorial text-offwhite sm:text-4xl lg:text-5xl xl:leading-[1.06]">
                  <span className="block">{siteContent.blueprint.headlineLine1}</span>
                  <span className="mt-1 block text-silver/85">
                    {siteContent.blueprint.headlineLine2}
                  </span>
                </h2>

                <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
                  {siteContent.blueprint.supportingCopy}
                </p>

                {/* Scroll-driven stage telemetry */}
                <div className="mt-10 space-y-3 border-t border-silver/15 pt-6">
                  {siteContent.blueprint.stages.map((stage, idx) => {
                    const active = idx === activeStageIndex;
                    const completed = idx < activeStageIndex;
                    return (
                      <div
                        key={stage.label}
                        className={`flex items-start justify-between gap-4 border-l-2 py-2 pl-4 transition-all duration-300 ${
                          active
                            ? 'border-precision bg-titanium/65'
                            : completed
                            ? 'border-silver/40 opacity-70'
                            : 'border-silver/10 opacity-45'
                        }`}
                      >
                        <div>
                          <p className="font-mono text-xs uppercase tracking-[0.2em] text-offwhite">
                            {stage.label}
                          </p>
                          <p className="mt-1 text-xs text-muted">{stage.detail}</p>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`mt-1 h-1.5 w-1.5 ${
                            active ? 'bg-precision' : 'bg-silver/25'
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right 3D Blueprint -> Reality Viewport */}
              <div className="lg:col-span-7">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-silver/15 bg-graphite/90 shadow-[0_24px_80px_rgba(0,0,0,0.65)] lg:aspect-[16/12]">
                  {/* Technical CAD Crosshair Frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 z-10 border border-precision/15"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-6 top-6 z-10 flex items-center gap-3"
                  >
                    <span className="h-2 w-2 border border-precision bg-precision/20" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-precision">
                      {progress < 0.34
                        ? 'CAD WIREFRAME // SECTIONAL GEOMETRY'
                        : progress < 0.72
                        ? 'VOLUMETRIC MASS // STRUCTURAL CASTING'
                        : 'MACHINED REALITY // SURFACE FINISH'}
                    </span>
                  </div>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-6 top-6 z-10 font-mono text-[10px] tracking-[0.22em] text-silver/70"
                  >
                    TRANSFORMATION // {percentDisplay}%
                  </div>

                  <SceneWrapper
                    camera={{ position: [0, 0.55, 4.9], fov: 35 }}
                    fallback={
                      <DefaultWebGLFallback label="CAD TO REALITY // SCROLL TRANSFORMATION" />
                    }
                  >
                    <BlueprintComponent progress={progress} reducedMotion={reducedMotion} />
                  </SceneWrapper>

                  {/* Bottom progress bar synced to scroll */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-0.5 bg-silver/10">
                    <div
                      className="h-full bg-precision transition-[width] duration-75"
                      style={{ width: `${Math.round(progress * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
