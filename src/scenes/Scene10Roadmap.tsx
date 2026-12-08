import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { PROPOSAL_SCENES } from '../data/proposalScenes';
import { SceneFrame } from '../components/SceneFrame';

interface SceneProps {
  showTechnical: boolean;
  presentationMode: boolean;
  isActive?: boolean;
}

interface RoadmapPhase {
  weeks: string;
  shortTitle: string;
  startWeek: number;
  spanWeeks: number;
  deliverable: string;
  signOff: string;
}

const PHASES: RoadmapPhase[] = [
  {
    weeks: 'Weeks 1–2',
    shortTitle: 'Discovery',
    startWeek: 1,
    spanWeeks: 2,
    deliverable: 'Mapped ERP tables, Excel registers, and 1-page screen blueprint.',
    signOff: 'Management signs off KPI definitions.',
  },
  {
    weeks: 'Week 3',
    shortTitle: 'Server setup',
    startWeek: 3,
    spanWeeks: 1,
    deliverable: 'In-house server running automated read-only ERP sync & backups.',
    signOff: 'IT verifies zero impact on live ERP.',
  },
  {
    weeks: 'Weeks 4–5',
    shortTitle: 'Inventory dashboard',
    startWeek: 4,
    spanWeeks: 2,
    deliverable: 'Live plot map across Available, Hold, Booked, and Registered.',
    signOff: 'Sales head confirms counts match site register.',
  },
  {
    weeks: 'Weeks 6–8',
    shortTitle: 'Sales & collections',
    startWeek: 6,
    spanWeeks: 3,
    deliverable: 'Lead funnel, payment milestones, and automated overdue alerts.',
    signOff: 'Accounts head matches totals against ERP ledger.',
  },
  {
    weeks: 'Weeks 9–10',
    shortTitle: 'Projects & redevelopment',
    startWeek: 9,
    spanWeeks: 2,
    deliverable: 'Progress stages, member consents, transit rent, and document status.',
    signOff: 'Project head verifies active milestones.',
  },
  {
    weeks: 'Week 11',
    shortTitle: 'Testing & training',
    startWeek: 11,
    spanWeeks: 1,
    deliverable: 'Parallel run against current reports plus hands-on team training.',
    signOff: 'Department leads complete acceptance check.',
  },
  {
    weeks: 'Week 12',
    shortTitle: 'Go-live',
    startWeek: 12,
    spanWeeks: 1,
    deliverable: 'Live daily reviews, runbooks, and monthly restore drill schedule.',
    signOff: 'Final management handover.',
  },
];

export function Scene10Roadmap({
  showTechnical,
  presentationMode,
  isActive = true,
}: SceneProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activePhase = PHASES[selectedIndex];

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const bars = svg.querySelectorAll('[data-week-bar]');

      const buildTimeline = (scrubConfig?: gsap.plugins.ScrollTriggerStaticVars) => {
        const tl = gsap.timeline(
          scrubConfig ? { scrollTrigger: scrubConfig } : undefined
        );

        tl.fromTo(
          bars,
          { scaleX: 0, opacity: 0.2, transformOrigin: 'left center' },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.6,
            stagger: 0.14,
            ease: 'power2.out',
          },
          0
        );

        return tl;
      };

      if (presentationMode) {
        if (isActive) buildTimeline();
      } else {
        buildTimeline({
          trigger: svg,
          start: 'top 80%',
          end: 'center 35%',
          scrub: 0.75,
        });
      }
    }, svgRef);

    return () => ctx.revert();
  }, [isActive, presentationMode]);

  const totalWeeks = 12;
  const chartLeft = 24;
  const chartWidth = 592;
  const weekWidth = chartWidth / totalWeeks;

  return (
    <SceneFrame
      scene={PROPOSAL_SCENES[9]}
      headline="12-week delivery."
      showTechnical={showTechnical}
      presentationMode={presentationMode}
    >
      <div className="rounded-2xl border border-[#DFD7C8] bg-white p-3 sm:p-5">
        <svg
          ref={svgRef}
          viewBox="0 0 640 242"
          fill="none"
          role="img"
          aria-label="Scroll-animated 12-week delivery roadmap from Week 1 Discovery to Week 12 Go-Live"
          className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
        >
          {Array.from({ length: totalWeeks }).map((_, i) => {
            const x = chartLeft + i * weekWidth;
            return (
              <g key={i}>
                <line x1={x} y1="34" x2={x} y2="224" stroke="#EFEAE0" strokeWidth="1" />
                <text
                  x={x + weekWidth / 2}
                  y="24"
                  textAnchor="middle"
                  fill="#6B766F"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  W{i + 1}
                </text>
              </g>
            );
          })}

          {PHASES.map((phase, idx) => {
            const x = chartLeft + (phase.startWeek - 1) * weekWidth + 2;
            const w = phase.spanWeeks * weekWidth - 4;
            const y = 46 + idx * 24;
            const isSelected = idx === selectedIndex;

            return (
              <g
                key={phase.weeks}
                onClick={() => setSelectedIndex(idx)}
                className="cursor-pointer"
              >
                <rect
                  data-week-bar
                  x={x}
                  y={y}
                  width={w}
                  height="18"
                  rx="4"
                  fill={isSelected ? '#C25934' : '#1B5E3C'}
                  fillOpacity={isSelected ? 1 : 0.8}
                />
                <text
                  x={x + w + 8 > 540 ? x - 8 : x + w + 8}
                  y={y + 13}
                  textAnchor={x + w + 8 > 540 ? 'end' : 'start'}
                  fill={isSelected ? '#A54725' : '#3D4A43'}
                  fontSize="10.5"
                  fontWeight={isSelected ? '700' : '500'}
                >
                  {phase.shortTitle}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Compact clickable phase readout */}
        <div className="mt-4 flex flex-col gap-3 rounded-xl border border-[#EFEAE0] bg-[#FAF8F3] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#C25934]">
              {activePhase.weeks} · {activePhase.shortTitle}
            </p>
            <p className="mt-1 flex items-start gap-1.5 text-sm font-medium text-[#18221D]">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E3C]" aria-hidden="true" />
              <span>{activePhase.deliverable}</span>
            </p>
            <p className="mt-1 text-xs text-[#526058]">Sign-off: {activePhase.signOff}</p>
          </div>
          <span className="text-[11px] text-[#7B867F] shrink-0">
            Click any week bar above
          </span>
        </div>
      </div>
    </SceneFrame>
  );
}
