import { type CSSProperties, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

export interface DataProblemSolutionItem {
  number: string;
  problem: string;
  workflow: string;
  outcome: string;
  accent?: 'green' | 'amber' | 'terracotta';
}

interface WorkflowDetailStripProps {
  sectionLabel: string;
  heading: string;
  items: DataProblemSolutionItem[];
}

export function WorkflowDetailStrip({
  sectionLabel,
  heading,
  items,
}: WorkflowDetailStripProps) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const rows = list.querySelectorAll('[data-wf-detail-card]');
      gsap.fromTo(
        rows,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: list,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, listRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="border-b border-[#D8CEBC] py-16 sm:py-22">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 xl:pr-44">
        <p className="tabular-nums-mono text-xs font-bold uppercase tracking-widest text-[#C25934]">
          {sectionLabel}
        </p>
        <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#141D18]">
          {heading}
        </h2>

        {/* Architectural Numbered Engineering Ledger */}
        <div
          ref={listRef}
          className="mt-8 overflow-hidden rounded-2xl border border-[#141D18]/15 bg-white divide-y divide-[#E4DDD0] shadow-[0_18px_40px_-28px_rgba(20,29,24,0.22)]"
        >
          {items.map((item) => {
            const accentHex =
              item.accent === 'amber'
                ? '#D97706'
                : item.accent === 'terracotta'
                  ? '#C25934'
                  : '#1B5E3C';
            const accentText =
              item.accent === 'amber'
                ? 'text-[#B45309]'
                : item.accent === 'terracotta'
                  ? 'text-[#C25934]'
                  : 'text-[#1B5E3C]';

            return (
              <article
                key={item.number}
                data-wf-detail-card
                style={{ '--ledger-accent': accentHex } as CSSProperties}
                className="ledger-row group grid grid-cols-1 gap-4 p-5 sm:p-6 md:grid-cols-12 md:items-center"
              >
                {/* Oversized Drafting Index */}
                <div className="md:col-span-2 flex items-baseline gap-2 md:flex-col">
                  <span
                    className={`tabular-nums-mono text-3xl sm:text-4xl font-bold tracking-tighter transition-transform duration-200 group-hover:translate-x-1 ${accentText}`}
                  >
                    {item.number}
                  </span>
                  <span className="tabular-nums-mono text-[10px] uppercase tracking-wider text-[#6B766F]">
                    Problem
                  </span>
                </div>

                {/* Problem + Automated Workflow */}
                <div className="md:col-span-7 space-y-2">
                  <h3 className="font-display text-lg font-bold text-[#141D18] transition-colors group-hover:text-[#14492E]">
                    {item.problem}
                  </h3>
                  <div className="flex items-start gap-2 text-sm text-[#435149]">
                    <ArrowRight
                      className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1.5 ${accentText}`}
                      aria-hidden="true"
                    />
                    <p className="leading-relaxed">{item.workflow}</p>
                  </div>
                </div>

                {/* Tactile Outcome Stamp */}
                <div className="md:col-span-3 md:text-right">
                  <div className="inline-block rounded-xl border border-[#DFD7C8] bg-[#FAF7F0] px-3.5 py-2.5 text-left transition-all duration-200 group-hover:border-[#141D18] group-hover:bg-[#141D18] group-hover:text-white">
                    <p className="tabular-nums-mono text-[9.5px] uppercase tracking-wider text-[#C25934] group-hover:text-[#FDE68A]">
                      Outcome
                    </p>
                    <p className="mt-0.5 text-xs font-semibold leading-snug text-[#14492E] group-hover:text-white">
                      {item.outcome}
                    </p>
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
