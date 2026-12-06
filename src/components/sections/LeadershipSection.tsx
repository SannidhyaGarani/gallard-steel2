import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SectionHeader } from '../layout/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export function LeadershipSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.leader-card',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="leadership"
      ref={sectionRef}
      aria-label="Executive Leadership"
      className="relative border-t border-silver/10 bg-graphite py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="mb-14 max-w-3xl">
          <SectionHeader
            eyebrow={siteContent.leadershipSection.eyebrow}
            titleLine1={siteContent.leadershipSection.headline}
            subtitle={siteContent.leadershipSection.subtitle}
          />
        </div>

        {/* Typography-led editorial leadership cards (no fabricated portraits) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteContent.leadershipSection.members.map((member, index) => (
            <article
              key={member.name}
              className="leader-card group relative flex flex-col justify-between border border-silver/15 bg-titanium/55 p-8 transition-colors duration-300 hover:border-precision/55"
            >
              <div>
                <div className="flex items-center justify-between border-b border-silver/10 pb-6">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      loading="lazy"
                      className="h-14 w-14 object-cover grayscale"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex h-14 w-14 items-center justify-center border border-silver/20 bg-graphite font-display text-lg font-semibold tracking-wider text-silver transition-colors group-hover:border-precision/60 group-hover:text-offwhite"
                    >
                      {member.monogram}
                    </div>
                  )}
                  <span className="font-mono text-[10px] tracking-[0.24em] text-muted">
                    DIR // 0{index + 1}
                  </span>
                </div>

                <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight text-offwhite">
                  {member.name}
                </h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-precision">
                  {member.role}
                </p>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-silver/10 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                <span>{siteContent.company.name}</span>
                <span aria-hidden="true" className="h-1.5 w-1.5 bg-precision/60" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
