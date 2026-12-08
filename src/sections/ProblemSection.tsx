import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import problemData from '../data/problemScenarios.json';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ProblemGlyph } from '../components/illustrations/ProblemGlyphs';

export function ProblemSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const cards = root.querySelectorAll<HTMLElement>('[data-problem-card]');
      gsap.from(cards, {
        opacity: 0,
        y: 28,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: root,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="problems"
      ref={sectionRef}
      className="border-b hairline-dark bg-[#0D1219] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index={problemData.sectionIndex}
          eyebrow={problemData.eyebrow}
          headline={problemData.headline}
          intro={problemData.intro}
          accent="amber"
        />

        {/* Editorial 2x2 hairline grid — single elevation, generous padding */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border hairline-dark bg-white/[0.08] md:grid-cols-2">
          {problemData.items.map((item) => (
            <article
              key={item.id}
              data-problem-card
              className="flex flex-col justify-between gap-8 bg-[#10161F] p-6 sm:p-8 lg:p-10 will-change-transform"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="tabular-nums-mono text-sm font-medium text-[#F59E0B]">
                    {item.number}
                  </span>
                  <ProblemGlyph type={item.visualType} />
                </div>

                <h3 className="mt-6 font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#F1F5F9]">
                  {item.title}
                </h3>

                <p className="mt-3 text-base leading-relaxed text-[#CBD5E1]">
                  {item.symptom}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {item.cost}
                </p>
              </div>

              <div className="flex items-baseline justify-between gap-4 border-t hairline-dark pt-5">
                <span className="text-xs text-[#94A3B8]">{item.metricLabel}</span>
                <span className="tabular-nums-mono text-sm font-semibold text-[#F1F5F9]">
                  {item.metricValue}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
