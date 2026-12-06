import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { industries } from '../../data/industries';
import { siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SectionHeader } from '../layout/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export function IndustriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.industry-panel',
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.14,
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
      id="industries"
      ref={sectionRef}
      aria-label="Industry Applications"
      className="relative border-t border-silver/10 bg-graphite py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="mb-16 max-w-3xl">
          <SectionHeader
            eyebrow={siteContent.industriesSection.eyebrow}
            titleLine1={siteContent.industriesSection.headline}
            subtitle={siteContent.industriesSection.subtitle}
          />
        </div>

        {/* Asymmetrical Editorial Panels */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {industries.map((industry, idx) => {
            // Railways & Industrial Engineering take wider asymmetrical spans
            const spanClass =
              idx === 0
                ? 'lg:col-span-7'
                : idx === 1
                ? 'lg:col-span-5'
                : idx === 2
                ? 'lg:col-span-5'
                : 'lg:col-span-7';

            return (
              <article
                key={industry.id}
                className={`industry-panel group relative flex min-h-[430px] flex-col justify-between overflow-hidden border border-silver/15 bg-titanium lg:min-h-[480px] ${spanClass}`}
              >
                {/* Background Editorial Image with subtle zoom on hover */}
                <img
                  src={industry.image}
                  alt={industry.imageAlt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-65 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-75"
                />

                {/* Cinematic dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/65 to-graphite/30 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-gradient-to-r from-graphite/80 via-transparent to-transparent" />

                {/* Top technical bar */}
                <div className="relative z-10 flex items-center justify-between border-b border-silver/10 px-6 py-4 backdrop-blur-[2px]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-precision">
                    {industry.tag}
                  </span>
                  <span className="font-mono text-xs tracking-[0.2em] text-silver/70">
                    /{industry.index}
                  </span>
                </div>

                {/* Bottom narrative */}
                <div className="relative z-10 p-6 sm:p-8">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-offwhite sm:text-3xl">
                    {industry.name}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-silver/85 sm:text-base">
                    {industry.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {industry.applications.map((app) => (
                      <span
                        key={app}
                        className="border border-silver/15 bg-graphite/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-silver backdrop-blur-sm"
                      >
                        {app}
                      </span>
                    ))}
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
