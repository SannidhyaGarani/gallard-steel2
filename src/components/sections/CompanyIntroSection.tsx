import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SectionHeader } from '../layout/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export function CompanyIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.intro-reveal',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        }
      );

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.08, yPercent: -4 },
          {
            scale: 1,
            yPercent: 4,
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
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="Company Introduction — Gallard Steel Limited"
      className="relative border-t border-silver/10 bg-titanium/35 py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Visual Column */}
          <div className="intro-reveal lg:col-span-6">
            <div className="relative overflow-hidden border border-silver/15 bg-graphite">
              <div className="aspect-[16/11] w-full overflow-hidden">
                <img
                  ref={imageRef}
                  src={siteContent.about.visualSlot.src}
                  alt={siteContent.about.visualSlot.alt}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-90 transition-opacity duration-700"
                />
              </div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite/90 via-transparent to-graphite/20" />

              {/* Editorial corner detail */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-silver/15 bg-graphite/90 px-5 py-3.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {siteContent.about.visualSlot.caption}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-precision">
                  EST. {siteContent.company.established}
                </span>
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative Column */}
          <div className="lg:col-span-6">
            <div className="intro-reveal">
              <SectionHeader
                eyebrow={siteContent.about.eyebrow}
                titleLine1={siteContent.about.headlineLine1}
                titleLine2={siteContent.about.headlineLine2}
              />
            </div>

            <div className="intro-reveal mt-8 space-y-5 text-base leading-relaxed text-silver/85 sm:text-lg">
              {siteContent.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Verified Editorial Identity Metadata */}
            <div className="intro-reveal mt-10 grid grid-cols-1 gap-4 border-t border-silver/15 pt-8 sm:grid-cols-2">
              {siteContent.about.editorialDetails.map((detail) => (
                <div
                  key={detail}
                  className="border border-silver/10 bg-graphite/70 px-5 py-4"
                >
                  <span className="block font-mono text-[11px] uppercase tracking-[0.24em] text-offwhite">
                    {detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
