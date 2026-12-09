import { type ReactNode, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Pause,
  Play,
} from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { filmAudio } from '../lib/filmAudio';
import { useDiscoveryChat } from '../lib/discoveryChatContext';
import { AUTOMATION_OPTIONS } from './CuteWhatsAppBot';
import { type SiteRoute } from './ProposalHeader';

export interface CinemaStep {
  num: string;
  label: string;
  source: string;
  engine: string;
  output: string;
  accent: string;
}

interface CinemaSubSiteShellProps {
  indexCode: string;
  title: string;
  tagline: string;
  defaultOffering: string;
  onNavigate: (route: SiteRoute) => void;
  topControls?: ReactNode;
  children: ReactNode;
}

export function CinemaSubSiteShell({
  indexCode,
  title,
  tagline,
  defaultOffering,
  onNavigate,
  topControls,
  children,
}: CinemaSubSiteShellProps) {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('[data-hero-reveal]'),
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: 'power3.out' }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[#070C09] text-[#F4F7F5]">
      {/* Minimal Editorial Cinema Sub-Site Opener */}
      <section className="border-b border-white/10 pt-6 pb-8 sm:pt-10 sm:pb-12">
        <div
          ref={heroRef}
          className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
        >
          <div
            data-hero-reveal
            className="flex flex-wrap items-center justify-between gap-3"
          >
            <button
              type="button"
              onClick={() => {
                filmAudio.playClick();
                onNavigate('home');
              }}
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 text-xs font-semibold text-[#D4E3DA] hover:border-white/30 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Overview</span>
            </button>

            <span className="tabular-nums-mono text-xs font-bold tracking-widest text-[#6EE7B7]">
              {indexCode} · SAMPLE DATA
            </span>
          </div>

          <div
            data-hero-reveal
            className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
              <h1
                className="font-display font-bold tracking-tight text-white"
                style={{ fontSize: 'clamp(1.9rem, 4.2vw, 3.4rem)' }}
              >
                {title}
              </h1>
              <p className="mt-1.5 text-sm sm:text-base text-[#9AB3A5]">
                {tagline}
              </p>
            </div>
            {topControls && <div className="shrink-0">{topControls}</div>}
          </div>
        </div>
      </section>

      {/* Main Interactive Visual Stages */}
      <div>{children}</div>

      {/* Unified Dark Kinetic 4-Week Sprint & Discovery Finale */}
      <DarkSprintTrack />
      <DarkDiscoveryFinale defaultOffering={defaultOffering} />
    </div>
  );
}

interface CinemaInteractivePipelineProps {
  sectionCode: string;
  headline: string;
  steps: CinemaStep[];
  renderVisual: (stepIndex: number, step: CinemaStep) => ReactNode;
}

export function CinemaInteractivePipeline({
  sectionCode,
  headline,
  steps,
  renderVisual,
}: CinemaInteractivePipelineProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);

  const current = steps[activeIdx] ?? steps[0];

  useEffect(() => {
    if (!autoPlay || prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % steps.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [autoPlay, steps.length]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelector('[data-stage-wrap]'),
        { y: 24, opacity: 0.15 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-b border-white/10 py-10 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clean Minimal Header */}
        <div className="mb-4 sm:mb-6 flex items-end justify-between gap-3">
          <div>
            <span className="tabular-nums-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#6EE7B7]">
              {sectionCode}
            </span>
            <h2 className="mt-1 font-display text-xl sm:text-3xl font-bold tracking-tight text-white">
              {headline}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              filmAudio.playClick();
              setAutoPlay((p) => !p);
            }}
            aria-label={autoPlay ? 'Pause flow' : 'Play flow'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/12"
          >
            {autoPlay ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Full-Bleed Dark Cinema Canvas */}
        <div
          data-stage-wrap
          onClick={() => {
            filmAudio.playClick();
            setAutoPlay(false);
            setActiveIdx((prev) => (prev + 1) % steps.length);
          }}
          className="cursor-pointer rounded-3xl border border-white/12 bg-[radial-gradient(circle_at_50%_30%,rgba(27,94,60,0.2),rgba(11,18,14,0.98)_75%)] p-3 sm:p-5"
        >
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#09100C] p-2 sm:p-3">
            {renderVisual(activeIdx, current)}
          </div>

          {/* 3-Node Visual Signal Strip (Reads -> Automates -> Output) */}
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
              <div>
                <span className="tabular-nums-mono block text-[10px] uppercase tracking-wider text-[#8CA698]">
                  Reads
                </span>
                <span className="text-xs sm:text-sm font-bold text-white">
                  {current.source}
                </span>
              </div>
              <ArrowRight className="hidden sm:block h-4 w-4 text-[#6EE7B7]" aria-hidden="true" />
            </div>

            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
              <div>
                <span className="tabular-nums-mono block text-[10px] uppercase tracking-wider text-[#8CA698]">
                  Automates
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#FDE68A]">
                  {current.engine}
                </span>
              </div>
              <ArrowRight className="hidden sm:block h-4 w-4 text-[#F97316]" aria-hidden="true" />
            </div>

            <div
              className="flex items-center justify-between rounded-xl border px-3.5 py-2.5"
              style={{
                borderColor: `${current.accent}66`,
                backgroundColor: `${current.accent}1A`,
              }}
            >
              <div>
                <span
                  className="tabular-nums-mono block text-[10px] uppercase tracking-wider"
                  style={{ color: current.accent }}
                >
                  Result
                </span>
                <span className="text-xs sm:text-sm font-bold text-white">
                  {current.output}
                </span>
              </div>
              <span
                className="tabular-nums-mono text-xs font-bold"
                style={{ color: current.accent }}
              >
                {current.num}
              </span>
            </div>
          </div>

          {/* Interactive Timeline Step Buttons (Thumb-Friendly >= 44px) */}
          <div
            role="tablist"
            aria-label={headline}
            onClick={(e) => e.stopPropagation()}
            className={`mt-3 grid gap-2 ${
              steps.length === 6
                ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
                : 'grid-cols-2 sm:grid-cols-4'
            }`}
          >
            {steps.map((s, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={s.num}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    filmAudio.playClick();
                    setAutoPlay(false);
                    setActiveIdx(idx);
                  }}
                  className={`flex min-h-12 flex-col justify-center rounded-xl border px-3 py-2 text-left transition-all duration-200 ${
                    active
                      ? 'border-white bg-white text-[#070C09]'
                      : 'border-white/10 bg-white/[0.04] text-[#D2E0D8] hover:border-white/30 hover:text-white'
                  }`}
                >
                  <span
                    className={`tabular-nums-mono text-[10px] font-bold ${
                      active ? 'text-[#C25934]' : 'text-[#6EE7B7]'
                    }`}
                  >
                    {s.num}
                  </span>
                  <span className="mt-0.5 text-xs font-bold leading-tight truncate">
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const SPRINT_WEEKS = [
  { code: 'W1', title: 'Read-Only Sync', pct: 25, color: '#6EE7B7' },
  { code: 'W2', title: 'Live Views', pct: 50, color: '#FDE68A' },
  { code: 'W3', title: 'Mail & Bot', pct: 75, color: '#F97316' },
  { code: 'W4', title: 'Go-Live ✓', pct: 100, color: '#10B981' },
] as const;

export function DarkSprintTrack() {
  const [selected, setSelected] = useState(3);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const bar = el.querySelector('[data-sprint-fill]');
      const tiles = el.querySelectorAll('[data-sprint-tile]');
      if (bar) {
        gsap.fromTo(
          bar,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 84%', once: true },
          }
        );
      }
      if (tiles.length) {
        gsap.fromTo(
          tiles,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 84%', once: true },
          }
        );
      }
    }, trackRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how"
      aria-label="4-week delivery sprint"
      className="border-b border-white/10 bg-[#0B120E] py-14 sm:py-20"
    >
      <div ref={trackRef} className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="tabular-nums-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FDE68A]">
              4-Week Delivery
            </span>
            <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Live in 28 days.
            </h2>
          </div>
          <span className="tabular-nums-mono text-xs text-[#8CA698]">
            Weekly sign-off
          </span>
        </div>

        {/* Sleek Animated Horizontal Rail */}
        <div className="mt-7 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            data-sprint-fill
            className="h-full rounded-full bg-gradient-to-r from-[#6EE7B7] via-[#FDE68A] to-[#F97316]"
          />
        </div>

        {/* 4 Giant-Number Kinetic Sprint Tiles */}
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {SPRINT_WEEKS.map((w, idx) => {
            const active = idx === selected;
            return (
              <button
                key={w.code}
                type="button"
                data-sprint-tile
                onClick={() => {
                  filmAudio.playClick();
                  setSelected(idx);
                }}
                onMouseEnter={() => setSelected(idx)}
                className={`flex min-h-28 flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 ${
                  active
                    ? 'border-white/35 bg-[#15241C] shadow-xl'
                    : 'border-white/10 bg-[#0E1612] hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="tabular-nums-mono text-2xl sm:text-3xl font-bold leading-none"
                    style={{ color: w.color }}
                  >
                    {w.code}
                  </span>
                  <span className="tabular-nums-mono text-xs text-[#8CA698]">
                    {w.pct}%
                  </span>
                </div>
                <p className="mt-4 font-display text-sm sm:text-base font-bold text-white">
                  {w.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function DarkDiscoveryFinale({
  defaultOffering,
}: {
  defaultOffering?: string;
}) {
  const { openDiscoveryChat } = useDiscoveryChat();

  return (
    <section
      id="book-discovery"
      aria-label="Start a discovery session"
      className="relative overflow-hidden bg-[#070C09] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1B5E3C]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <span className="tabular-nums-mono text-xs font-bold uppercase tracking-[0.22em] text-[#6EE7B7]">
          Start Your Automation
        </span>
        <h2
          className="mt-3 font-display font-bold tracking-tight text-white"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.8rem)' }}
        >
          Book a 1-hour discovery.
        </h2>

        {/* Direct Topic Launchers */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          {AUTOMATION_OPTIONS.map((item) => {
            const isDefault = defaultOffering === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => {
                  filmAudio.playClick();
                  openDiscoveryChat(item.value);
                }}
                className={`min-h-11 rounded-xl border px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                  isDefault
                    ? 'border-[#6EE7B7] bg-[#1B5E3C] text-white'
                    : 'border-white/15 bg-white/5 text-[#D8E6DF] hover:border-white/40 hover:bg-white/12 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Single Primary CTA */}
        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={() => {
              filmAudio.playChime();
              openDiscoveryChat(defaultOffering);
            }}
            className="btn-creative inline-flex min-h-13 items-center gap-2.5 rounded-2xl bg-[#C25934] px-7 py-3 text-sm sm:text-base font-bold text-white shadow-2xl hover:bg-[#A54725]"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span>Start Guided Discovery</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
