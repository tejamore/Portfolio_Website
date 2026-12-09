import { useEffect, useRef } from 'react';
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
  heading,
  items,
}: WorkflowDetailStripProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const cards = grid.querySelectorAll('article');
      if (cards.length) {
        gsap.fromTo(
          cards,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: grid,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      const dots = grid.querySelectorAll('[data-flow-dot]');
      dots.forEach((dot, idx) => {
        gsap.fromTo(
          dot,
          { x: 0, opacity: 0.2 },
          {
            x: 112,
            opacity: 1,
            duration: 1.5,
            delay: idx * 0.25,
            repeat: -1,
            repeatDelay: 0.35,
            ease: 'power1.inOut',
          }
        );
      });
    }, gridRef);

    return () => ctx.revert();
  }, [items]);

  return (
    <section className="border-b border-[#D8CEBC] py-10 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 xl:pr-44">
        <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#141D18]">
          {heading}
        </h2>

        {/* Compact Visual Flow Cards (Zero Paragraphs, Mobile-First) */}
        <div
          ref={gridRef}
          className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2"
        >
          {items.map((item) => {
            const accentHex =
              item.accent === 'amber'
                ? '#D97706'
                : item.accent === 'terracotta'
                  ? '#C25934'
                  : '#1B5E3C';

            return (
              <article
                key={item.number}
                className="group flex flex-col justify-between gap-3 rounded-2xl border border-[#DFD7C8] bg-white p-4 transition-all duration-200 hover:border-[#1B5E3C] hover:shadow-md"
              >
                {/* Animated Mini Visual Pipeline SVG */}
                <svg
                  viewBox="0 0 260 56"
                  fill="none"
                  aria-hidden="true"
                  className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
                >
                  {/* Manual / Source Node */}
                  <rect x="12" y="12" width="58" height="32" rx="8" fill="#EFEAE0" stroke="#C5BBA8" />
                  <text x="41" y="32" textAnchor="middle" fill="#526058" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    #{item.number}
                  </text>

                  {/* Animated Flow Line */}
                  <line x1="74" y1="28" x2="186" y2="28" stroke={accentHex} strokeWidth="2.2" strokeDasharray="5 4" />
                  <path d="M180 23 L187 28 L180 33" stroke={accentHex} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

                  <g data-flow-dot className="packet-glow">
                    <circle cx="74" cy="28" r="8" fill={accentHex} fillOpacity="0.25" />
                    <circle cx="74" cy="28" r="4.2" fill={accentHex} stroke="#FFFFFF" strokeWidth="1.4" />
                  </g>

                  {/* Automated Result Node */}
                  <rect x="190" y="12" width="58" height="32" rx="8" fill={accentHex} />
                  <path
                    d="M212 28 L217 33 L227 23"
                    stroke="#FFFFFF"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                {/* Ultra-Concise Title & Outcome Only (No Paragraph Wall) */}
                <div>
                  <h3 className="font-display text-sm sm:text-base font-bold text-[#141D18] leading-snug">
                    {item.problem}
                  </h3>
                  <p
                    className="mt-1 text-xs font-semibold leading-snug"
                    style={{ color: accentHex }}
                  >
                    → {item.outcome}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
