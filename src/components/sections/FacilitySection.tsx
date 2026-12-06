import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin } from 'lucide-react';
import { siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function FacilitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.12, yPercent: -5 },
          {
            scale: 1,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      gsap.fromTo(
        '.facility-reveal',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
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
      id="facility"
      ref={sectionRef}
      aria-label="Manufacturing Facility — Pithampur"
      className="relative min-h-[88vh] overflow-hidden border-t border-silver/10 bg-graphite py-28 lg:py-40"
    >
      {/* Replaceable Full-Screen Facility Visual Slot */}
      <div className="absolute inset-0 overflow-hidden">
        {siteContent.facilitySection.mediaSlot.videoSrc ? (
          <video
            src={siteContent.facilitySection.mediaSlot.videoSrc}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover opacity-55"
          />
        ) : (
          <img
            ref={bgRef}
            src={siteContent.facilitySection.mediaSlot.imageSrc}
            alt={siteContent.facilitySection.mediaSlot.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover opacity-55"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/80 to-graphite/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-graphite/75" />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col justify-between px-6 lg:px-12">
        <div className="max-w-3xl">
          <div className="facility-reveal mb-4 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-7 bg-precision" />
            <span className="tech-label text-precision">
              {siteContent.facilitySection.eyebrow}
            </span>
          </div>

          <h2 className="facility-reveal font-display text-3xl font-semibold tracking-editorial text-offwhite sm:text-5xl lg:text-6xl lg:leading-[1.03]">
            <span className="block">{siteContent.facilitySection.headlineLine1}</span>
            <span className="mt-1.5 block text-silver/85">
              {siteContent.facilitySection.headlineLine2}
            </span>
          </h2>

          <p className="facility-reveal mt-6 max-w-2xl text-base leading-relaxed text-silver/85 sm:text-lg">
            {siteContent.facilitySection.description}
          </p>
        </div>

        {/* Operational Pillars + Verified Facility Location */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-silver/15 pt-10 lg:grid-cols-12">
          <div className="facility-reveal lg:col-span-7">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              Operational Focus Areas
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
              {siteContent.facilitySection.pillars.map((pillar) => (
                <div
                  key={pillar.code}
                  className="border border-silver/15 bg-graphite/75 px-4 py-3.5 backdrop-blur-md"
                >
                  <span className="block font-mono text-[10px] tracking-[0.2em] text-precision">
                    {pillar.code}
                  </span>
                  <span className="mt-1 block text-sm font-medium text-offwhite">
                    {pillar.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="facility-reveal lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:justify-end">
            <div className="w-full max-w-md border border-silver/20 bg-graphite/85 p-6 backdrop-blur-md">
              <div className="flex items-center gap-2.5 text-precision">
                <MapPin className="h-4 w-4" />
                <span className="font-mono text-[10px] uppercase tracking-[0.24em]">
                  Manufacturing Facility Address
                </span>
              </div>
              <address className="mt-3 not-italic text-sm leading-relaxed text-offwhite">
                {siteContent.company.manufacturingFacility.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <p className="mt-4 border-t border-silver/10 pt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                {siteContent.facilitySection.mediaSlot.placeholderNotice}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
