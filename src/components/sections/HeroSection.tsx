import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { Button } from '../ui/Button';
import { SceneWrapper, DefaultWebGLFallback } from '../three/SceneWrapper';
import { HeroTractionAssembly } from '../three/HeroTractionAssembly';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        gsap.fromTo(
          '.hero-stagger',
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 1.05,
            stagger: 0.11,
            ease: 'power3.out',
            delay: 0.25,
          }
        );

        gsap.fromTo(
          '.hero-hud-line',
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 1.1,
            stagger: 0.12,
            ease: 'power2.out',
            delay: 0.1,
          }
        );
      }

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Hero — Gallard Steel Limited"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-graphite pt-24 pb-16 lg:pt-28"
    >
      {/* Subtle blueprint radial backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-radial-titanium" />
      <div className="blueprint-grid-fine pointer-events-none absolute inset-0 opacity-65" />

      {/* Full-viewport 3D Engineering Assembly */}
      <div className="absolute inset-0 z-0">
        <SceneWrapper
          camera={{ position: [1.15, 0.65, 5.4], fov: 35 }}
          fallback={<DefaultWebGLFallback label="TRACTION & STATOR ASSEMBLY // 3D VIEW" />}
        >
          <HeroTractionAssembly scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
        </SceneWrapper>
      </div>

      {/* Vignette gradients ensuring crisp editorial legibility over 3D */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-graphite via-graphite/75 to-transparent lg:via-graphite/45" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-graphite to-transparent" />

      {/* Technical HUD framing lines & corner coordinates */}
      <div
        ref={hudRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] mx-auto max-w-[1440px] px-6 lg:px-12"
      >
        <div className="hero-hud-line origin-left mt-24 h-px w-full bg-gradient-to-r from-precision/45 via-silver/15 to-transparent" />
      </div>

      {/* Main Content Layer */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div ref={copyRef} className="lg:col-span-7">
            <div className="hero-stagger mb-6 inline-flex items-center gap-3 border border-silver/15 bg-titanium/70 px-3.5 py-1.5 backdrop-blur-md">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-precision" />
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-silver">
                {siteContent.hero.eyebrow}
              </span>
            </div>

            <h1 className="hero-stagger font-display text-4xl font-bold tracking-editorial text-offwhite sm:text-5xl md:text-6xl lg:text-[4.25rem] lg:leading-[0.98] xl:text-[4.75rem]">
              <span className="block">{siteContent.hero.headlineLine1}</span>
              <span className="mt-2 block metallic-text">{siteContent.hero.headlineLine2}</span>
            </h1>

            <p className="hero-stagger mt-7 max-w-xl text-base leading-relaxed text-silver/85 sm:text-lg">
              {siteContent.hero.supportingCopy}
            </p>

            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
              <Button href={siteContent.hero.primaryCta.href} variant="primary">
                {siteContent.hero.primaryCta.label}
              </Button>
              <Button href={siteContent.hero.secondaryCta.href} variant="secondary">
                {siteContent.hero.secondaryCta.label}
              </Button>
            </div>

            {/* Technical labels strip */}
            <div className="hero-stagger mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-silver/15 pt-6">
              {siteContent.hero.technicalLabels.map((label) => (
                <div key={label} className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-1 w-1 bg-precision/80" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Technical Component Annotations (Desktop) */}
          <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:justify-end">
            <div className="hero-stagger w-full max-w-xs space-y-3 border border-silver/15 bg-graphite/65 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-silver/10 pb-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-precision">
                  ASSEMBLY ARCHITECTURE
                </span>
                <span className="font-mono text-[10px] text-muted">3D // LIVE</span>
              </div>
              {siteContent.hero.annotations.map((ann) => (
                <div
                  key={ann.id}
                  className="flex items-start justify-between gap-4 border-b border-silver/5 pb-2 last:border-none last:pb-0"
                >
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.18em] text-offwhite">
                      {ann.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[9px] tracking-[0.2em] text-muted">
                      {ann.code}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-precision">{ann.id}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-muted">
          Scroll to Explore
        </span>
        <div className="h-7 w-px bg-gradient-to-b from-precision to-transparent" />
      </div>
    </section>
  );
}
