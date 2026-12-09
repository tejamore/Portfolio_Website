import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { filmAudio } from '../lib/filmAudio';
import { useDiscoveryChat } from '../lib/discoveryChatContext';

interface ManifestoWord {
  text: string;
  accent?: 'emerald' | 'gold' | 'terracotta';
}

const MANIFESTO_WORDS: ManifestoWord[] = [
  { text: 'We' },
  { text: 'engineer' },
  { text: 'read-only', accent: 'emerald' },
  { text: 'automation' },
  { text: 'around' },
  { text: 'your' },
  { text: 'existing', accent: 'gold' },
  { text: 'ERP,' },
  { text: 'building' },
  { text: 'sales,' },
  { text: 'Excel,' },
  { text: 'and' },
  { text: 'WhatsApp' },
  { text: '—' },
  { text: 'live' },
  { text: 'in' },
  { text: '4' },
  { text: 'weeks.', accent: 'terracotta' },
];

const PILLARS = [
  {
    num: '01',
    title: 'Zero ERP Migration',
    metric: '0% Code Touched',
    color: '#6EE7B7',
  },
  {
    num: '02',
    title: 'Built Around Your Ops',
    metric: '100% Custom Rules',
    color: '#FDE68A',
  },
  {
    num: '03',
    title: 'Direct Engineering',
    metric: '28-Day Go-Live',
    color: '#F97316',
  },
] as const;

export function WhoKineticSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activePillar, setActivePillar] = useState(0);
  const { openDiscoveryChat } = useDiscoveryChat();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const words = section.querySelectorAll('[data-who-word]');
      const cards = section.querySelectorAll('[data-who-card]');
      const line = section.querySelector('[data-who-line]');

      // Scroll-scrubbed word-by-word illumination (Aha! Concepts #who feel)
      gsap.fromTo(
        words,
        { opacity: 0.16, y: 8 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            end: 'center 42%',
            scrub: 0.75,
          },
        }
      );

      gsap.fromTo(
        line,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: line,
            start: 'top 86%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        cards,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.11,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cards[0],
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="who"
      ref={sectionRef}
      aria-label="Who we are"
      className="relative overflow-hidden border-b border-white/10 bg-[#0E1612] py-16 sm:py-24 lg:py-28 text-[#F6F2E8]"
    >
      {/* Subtle Ambient Architectural Depth Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[780px] -translate-x-1/2 rounded-full bg-[#1B5E3C]/16 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Minimal Editorial Chapter Kicker */}
        <div className="flex items-center justify-between gap-4">
          <span className="tabular-nums-mono text-xs font-bold uppercase tracking-[0.22em] text-[#6EE7B7]">
            01 · Who We Are
          </span>
          <span className="tabular-nums-mono text-[11px] text-[#7F988A]">
            Nhurdel Studio
          </span>
        </div>

        {/* Scroll-Scrubbed Kinetic Editorial Manifesto */}
        <h2
          className="mt-6 sm:mt-8 font-display font-bold leading-[1.12] tracking-tight"
          style={{ fontSize: 'clamp(1.8rem, 4.4vw, 3.6rem)' }}
        >
          {MANIFESTO_WORDS.map((word, idx) => {
            const colorClass =
              word.accent === 'emerald'
                ? 'text-[#6EE7B7]'
                : word.accent === 'gold'
                  ? 'text-[#FDE68A]'
                  : word.accent === 'terracotta'
                    ? 'text-[#F97316]'
                    : 'text-white';
            return (
              <span
                key={`${word.text}-${idx}`}
                data-who-word
                className={`mr-[0.26em] inline-block will-change-transform ${colorClass}`}
              >
                {word.text}
              </span>
            );
          })}
        </h2>

        {/* Animated Hairline Divider */}
        <div
          data-who-line
          aria-hidden="true"
          className="my-8 sm:my-12 h-[1px] w-full bg-gradient-to-r from-[#6EE7B7]/60 via-[#FDE68A]/40 to-transparent"
        />

        {/* 3 Interactive Tactile Visual Pillars (Zero Prose Clutter) */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {PILLARS.map((pillar, idx) => {
            const selected = idx === activePillar;
            return (
              <button
                key={pillar.num}
                type="button"
                data-who-card
                onMouseEnter={() => setActivePillar(idx)}
                onMouseMove={handleCardMove}
                onClick={() => {
                  setActivePillar(idx);
                  filmAudio.playClick();
                }}
                className={`switchboard-tab group flex min-h-28 flex-col justify-between rounded-2xl border p-4 sm:p-5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#FDE68A] ${
                  selected
                    ? 'border-white/30 bg-[#15241C] shadow-xl'
                    : 'border-white/10 bg-[#111B16] hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="tabular-nums-mono text-xs font-bold"
                    style={{ color: pillar.color }}
                  >
                    {pillar.num}
                  </span>
                  <span
                    className="tabular-nums-mono text-[11px] font-semibold"
                    style={{ color: pillar.color }}
                  >
                    {pillar.metric}
                  </span>
                </div>

                <div className="mt-4 flex items-end justify-between gap-2">
                  <span className="font-display text-base sm:text-lg font-bold tracking-tight text-white">
                    {pillar.title}
                  </span>
                  <ArrowUpRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      selected
                        ? 'translate-x-0.5 -translate-y-0.5 text-[#FDE68A]'
                        : 'text-white/40 group-hover:text-white'
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Single Clean Studio Action */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              filmAudio.playClick();
              openDiscoveryChat();
            }}
            className="btn-creative inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#0B120E] hover:bg-[#FDE68A]"
          >
            <span>Start a 1-Hr Discovery</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="tabular-nums-mono hidden sm:inline text-xs text-[#7F988A]">
            Scroll to inspect live systems ↓
          </span>
        </div>
      </div>
    </section>
  );
}
