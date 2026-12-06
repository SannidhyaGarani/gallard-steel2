import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SectionHeader } from '../layout/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export function MaterialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeMaterial, setActiveMaterial] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.material-card',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 74%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="materials"
      ref={sectionRef}
      aria-label="Manufacturing and Material Expertise"
      className="relative border-t border-silver/10 bg-graphite py-24 lg:py-36"
    >
      {/* Subtle molten-to-cool radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(74,157,206,0.08),transparent_55%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="mb-16 max-w-3xl">
          <SectionHeader
            eyebrow={siteContent.materialsSection.eyebrow}
            titleLine1={siteContent.materialsSection.headlineLine1}
            titleLine2={siteContent.materialsSection.headlineLine2}
            subtitle={siteContent.materialsSection.subtitle}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {siteContent.materialsSection.categories.map((material, idx) => {
            const isActive = idx === activeMaterial;
            return (
              <article
                key={material.id}
                onMouseEnter={() => setActiveMaterial(idx)}
                onFocus={() => setActiveMaterial(idx)}
                tabIndex={0}
                className={`material-card group relative flex flex-col overflow-hidden border transition-all duration-500 ${
                  isActive
                    ? 'border-precision/65 bg-titanium shadow-[0_24px_60px_rgba(0,0,0,0.55)]'
                    : 'border-silver/15 bg-titanium/55 hover:border-silver/35'
                }`}
              >
                {/* Macro Material Visual */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-graphite">
                  <img
                    src={material.image}
                    alt={material.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-titanium via-transparent to-graphite/40" />

                  <div className="absolute left-5 top-5 flex items-center gap-2.5 border border-silver/20 bg-graphite/80 px-3 py-1 backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 bg-precision" />
                    <span className="font-mono text-[10px] tracking-[0.22em] text-silver">
                      {material.code}
                    </span>
                  </div>
                </div>

                {/* Material Details */}
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-precision">
                      {material.subtitle}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-offwhite">
                      {material.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-silver/85">
                      {material.description}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-silver/10 pt-5">
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                      Representative Applications
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {material.applications.map((app) => (
                        <span
                          key={app}
                          className="border border-silver/10 bg-graphite/70 px-2.5 py-1 font-mono text-[10px] text-silver/85"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
