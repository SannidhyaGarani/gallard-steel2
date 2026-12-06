import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SectionHeader } from '../layout/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export function ApproachSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 68%',
              end: 'bottom 78%',
              scrub: true,
            },
          }
        );
      }

      gsap.fromTo(
        '.approach-stage',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="approach"
      ref={sectionRef}
      aria-label="Quality and Engineering Approach"
      className="relative border-t border-silver/10 bg-titanium/30 py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="mb-16 max-w-3xl">
          <SectionHeader
            eyebrow={siteContent.approachSection.eyebrow}
            titleLine1={siteContent.approachSection.headline}
            subtitle={siteContent.approachSection.subtitle}
          />
        </div>

        {/* Technical horizontal progress line (desktop) */}
        <div className="relative mb-8 hidden lg:block">
          <div className="h-px w-full bg-silver/15" />
          <div
            ref={lineRef}
            className="absolute inset-y-0 left-0 h-px w-full origin-left bg-precision"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
          {siteContent.approachSection.stages.map((stage) => (
            <div
              key={stage.number}
              className="approach-stage group relative flex flex-col justify-between border border-silver/15 bg-graphite/85 p-6 transition-colors duration-300 hover:border-precision/60"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.24em] text-precision">
                    {stage.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 bg-silver/25 transition-colors group-hover:bg-precision"
                  />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-offwhite">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-silver/80">
                  {stage.description}
                </p>
              </div>

              <div className="mt-7 border-t border-silver/10 pt-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  {stage.detail}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
