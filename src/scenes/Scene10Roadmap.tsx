import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { PROPOSAL_SCENES } from '../data/proposalScenes';
import { SceneFrame } from '../components/SceneFrame';

interface SceneProps {
  showTechnical: boolean;
  presentationMode: boolean;
  isActive?: boolean;
}

interface SprintWeek {
  weekLabel: string;
  shortCode: string;
  title: string;
  accent: string;
  progressPercent: number;
}

const SPRINT_WEEKS: SprintWeek[] = [
  {
    weekLabel: 'Week 1',
    shortCode: 'W1',
    title: 'Auto-Sync',
    accent: '#1B5E3C',
    progressPercent: 25,
  },
  {
    weekLabel: 'Week 2',
    shortCode: 'W2',
    title: 'Core Views',
    accent: '#D97706',
    progressPercent: 50,
  },
  {
    weekLabel: 'Week 3',
    shortCode: 'W3',
    title: 'Alerts & Bot',
    accent: '#C25934',
    progressPercent: 75,
  },
  {
    weekLabel: 'Week 4',
    shortCode: 'W4',
    title: 'Go-Live',
    accent: '#14492E',
    progressPercent: 100,
  },
];

export function Scene10Roadmap({
  showTechnical,
  presentationMode,
  isActive = true,
}: SceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const svg = svgRef.current;
    const container = containerRef.current;
    if (!svg || !container || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const progressTrack = svg.querySelector('[data-sprint-track]');
      const packet = svg.querySelector('[data-sprint-packet]');
      const nodes = svg.querySelectorAll('[data-sprint-node]');
      const cards = container.querySelectorAll('[data-sprint-card]');

      const buildTimeline = (scrubConfig?: gsap.plugins.ScrollTriggerStaticVars) => {
        const tl = gsap.timeline(
          scrubConfig ? { scrollTrigger: scrubConfig } : undefined
        );

        tl.fromTo(
          progressTrack,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 1, ease: 'none' },
          0
        )
          .fromTo(
            packet,
            { x: 0 },
            { x: 588, duration: 1, ease: 'none' },
            0
          )
          .fromTo(
            nodes,
            { scale: 0.7, opacity: 0.35, transformOrigin: 'center center' },
            {
              scale: 1,
              opacity: 1,
              stagger: 0.22,
              duration: 0.3,
              ease: 'back.out(1.6)',
            },
            0.05
          )
          .fromTo(
            cards,
            { y: 14, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.12,
              duration: 0.3,
              ease: 'power2.out',
            },
            0.1
          );

        return tl;
      };

      if (presentationMode) {
        if (isActive) buildTimeline();
      } else {
        buildTimeline({
          trigger: container,
          start: 'top 82%',
          end: 'center 42%',
          scrub: 0.75,
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [isActive, presentationMode]);

  const nodeXPositions = [110, 306, 502, 698];

  return (
    <SceneFrame
      scene={PROPOSAL_SCENES[11]}
      headline="Live in 4 weeks."
      sampleNote="4-Week Sprint"
      showTechnical={showTechnical}
      presentationMode={presentationMode}
      compact
    >
      <div
        ref={containerRef}
        className="rounded-2xl border border-[#DFD7C8] bg-white p-3 sm:p-5"
      >
        {/* Dynamic Scroll-Scrubbed 4-Week Sprint Track SVG */}
        <svg
          ref={svgRef}
          viewBox="0 0 808 148"
          fill="none"
          role="img"
          aria-label="Dynamic 4-week sprint from Week 1 Auto-Sync to Week 4 Go-Live"
          className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
        >
          <path d="M0 72 H808" stroke="#EFEAE0" strokeWidth="1" />

          <text
            x="24"
            y="24"
            fill="#14492E"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
          >
            4-WEEK SPRINT
          </text>
          <text
            x="784"
            y="24"
            textAnchor="end"
            fill="#C25934"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
          >
            LIVE DAY 28
          </text>

          <line
            x1="110"
            y1="72"
            x2="698"
            y2="72"
            stroke="#DFD7C8"
            strokeWidth="6"
            strokeLinecap="round"
          />

          <line
            data-sprint-track
            x1="110"
            y1="72"
            x2="698"
            y2="72"
            stroke="#1B5E3C"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {SPRINT_WEEKS.map((week, idx) => {
            const cx = nodeXPositions[idx];
            const isSelected = idx === selectedIndex;
            const isReached = idx <= selectedIndex;

            return (
              <g
                key={week.shortCode}
                data-sprint-node
                onClick={() => setSelectedIndex(idx)}
                onMouseEnter={() => setSelectedIndex(idx)}
                className="cursor-pointer"
              >
                {isSelected && (
                  <circle
                    cx={cx}
                    cy="72"
                    r="24"
                    fill={week.accent}
                    fillOpacity="0.22"
                    className="animate-sprint-pulse"
                  />
                )}

                <circle
                  cx={cx}
                  cy="72"
                  r={isSelected ? 19 : 15}
                  fill={isSelected ? week.accent : isReached ? '#1B5E3C' : '#FFFFFF'}
                  stroke={isSelected ? '#18221D' : week.accent}
                  strokeWidth={isSelected ? '2.5' : '2'}
                />
                <text
                  x={cx}
                  y="76"
                  textAnchor="middle"
                  fill={isSelected || isReached ? '#FFFFFF' : '#18221D'}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {week.shortCode}
                </text>

                <text
                  x={cx}
                  y="112"
                  textAnchor="middle"
                  fill={isSelected ? '#18221D' : '#526058'}
                  fontSize="12"
                  fontWeight={isSelected ? '700' : '600'}
                >
                  {week.title}
                </text>
                <text
                  x={cx}
                  y="130"
                  textAnchor="middle"
                  fill={isSelected ? week.accent : '#8C968F'}
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {week.progressPercent}%
                </text>
              </g>
            );
          })}

          <g data-sprint-packet className="packet-glow">
            <circle cx="110" cy="72" r="12" fill="#C25934" fillOpacity="0.28" />
            <circle cx="110" cy="72" r="5.5" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.8" />
          </g>
        </svg>

        {/* 4 Compact Visual Progress Tiles */}
        <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {SPRINT_WEEKS.map((week, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={week.weekLabel}
                type="button"
                data-sprint-card
                onClick={() => setSelectedIndex(idx)}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`flex min-h-14 flex-col justify-between rounded-xl border p-3 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#1B5E3C] ${
                  isSelected
                    ? 'border-[#18221D] bg-[#18221D] text-white shadow-md'
                    : 'border-[#DFD7C8] bg-[#FAF8F3] text-[#18221D] hover:border-[#1B5E3C] hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`tabular-nums-mono text-[11px] font-bold ${
                      isSelected ? 'text-[#FDE68A]' : 'text-[#C25934]'
                    }`}
                  >
                    {week.shortCode}
                  </span>
                  <span
                    className={`tabular-nums-mono text-[10px] font-semibold ${
                      isSelected ? 'text-[#6EE7B7]' : 'text-[#6B766F]'
                    }`}
                  >
                    {week.progressPercent}%
                  </span>
                </div>

                <p className="mt-1 font-display text-sm font-bold leading-tight">
                  {week.title}
                </p>

                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-black/10">
                  <div
                    className="h-full origin-left rounded-full transition-transform duration-300"
                    style={{
                      width: `${week.progressPercent}%`,
                      backgroundColor: isSelected ? '#6EE7B7' : week.accent,
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </SceneFrame>
  );
}
