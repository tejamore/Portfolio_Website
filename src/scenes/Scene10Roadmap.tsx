import { useEffect, useRef, useState } from 'react';
import { Check, Zap } from 'lucide-react';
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
  softFill: string;
  progressPercent: number;
  deliverable: string;
  signOff: string;
  outputs: string[];
}

const SPRINT_WEEKS: SprintWeek[] = [
  {
    weekLabel: 'Week 1',
    shortCode: 'W1',
    title: 'Discovery & Auto-Sync',
    accent: '#1B5E3C',
    softFill: '#E8F1EC',
    progressPercent: 25,
    deliverable:
      'Audit ERP tables, Excel files & web goals, then deploy the live read-only sync or cloud staging environment.',
    signOff: 'Team confirms live synced sample data matches office records.',
    outputs: ['KPI Blueprint', 'Read-Only Sync / Staging', 'Zero ERP Disruption'],
  },
  {
    weekLabel: 'Week 2',
    shortCode: 'W2',
    title: 'Core Views & Workflows',
    accent: '#D97706',
    softFill: '#FEF3C7',
    progressPercent: 50,
    deliverable:
      'Build live dashboards (SO → Challan or Plot Map), automated Excel templates, or custom business web screens.',
    signOff: 'Department heads review live screens with real office data.',
    outputs: ['Live Dashboards', 'Apps Script Templates', 'Responsive UI'],
  },
  {
    weekLabel: 'Week 3',
    shortCode: 'W3',
    title: 'Alerts, Mail & Chatbot',
    accent: '#C25934',
    softFill: '#F9ECE6',
    progressPercent: 75,
    deliverable:
      'Activate automated 08:30 AM mail summaries, overdue & dispatch alerts, WhatsApp chatbot queries, and role logins.',
    signOff: 'Owners test real alerts, scheduled mails & role permissions.',
    outputs: ['Auto Mail Triggers', 'WhatsApp Bot Rules', 'Role Security'],
  },
  {
    weekLabel: 'Week 4',
    shortCode: 'W4',
    title: 'Testing & Go-Live',
    accent: '#14492E',
    softFill: '#E8F1EC',
    progressPercent: 100,
    deliverable:
      'Parallel validation against daily registers, hands-on staff training, backup verification, and full production launch.',
    signOff: 'Final management handover with backups & support runbook.',
    outputs: ['Parallel Audit', 'Team Training', 'Live Launch'],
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
  const activeWeek = SPRINT_WEEKS[selectedIndex];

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
            { y: 18, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.14,
              duration: 0.35,
              ease: 'power2.out',
            },
            0.12
          );

        return tl;
      };

      if (presentationMode) {
        if (isActive) buildTimeline();
      } else {
        buildTimeline({
          trigger: container,
          start: 'top 80%',
          end: 'center 38%',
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
      sampleNote="Fast sprint track"
      showTechnical={showTechnical}
      presentationMode={presentationMode}
    >
      <div
        ref={containerRef}
        className="rounded-2xl border border-[#DFD7C8] bg-white p-3 sm:p-5"
      >
        {/* Dynamic Scroll-Scrubbed 4-Week Sprint Track SVG */}
        <svg
          ref={svgRef}
          viewBox="0 0 808 158"
          fill="none"
          role="img"
          aria-label="Dynamic 4-week fast delivery track from Week 1 Discovery and Sync to Week 4 Testing and Go-Live"
          className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
        >
          {/* Subtle grid lines */}
          <path d="M0 78 H808" stroke="#EFEAE0" strokeWidth="1" />

          {/* Top sprint speed indicator */}
          <text
            x="24"
            y="26"
            fill="#14492E"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
          >
            4-WEEK FAST DELIVERY SPRINT
          </text>
          <text
            x="784"
            y="26"
            textAnchor="end"
            fill="#C25934"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
          >
            WEEKLY SIGN-OFF · LIVE DAY 28
          </text>

          {/* Base Horizontal Track */}
          <line
            x1="110"
            y1="78"
            x2="698"
            y2="78"
            stroke="#DFD7C8"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Dynamic Active Progress Rail */}
          <line
            data-sprint-track
            x1="110"
            y1="78"
            x2="698"
            y2="78"
            stroke="#1B5E3C"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* 4 Interactive Week Station Nodes */}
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
                    cy="78"
                    r="24"
                    fill={week.accent}
                    fillOpacity="0.22"
                    className="animate-sprint-pulse"
                  />
                )}

                <circle
                  cx={cx}
                  cy="78"
                  r={isSelected ? 19 : 15}
                  fill={isSelected ? week.accent : isReached ? '#1B5E3C' : '#FFFFFF'}
                  stroke={isSelected ? '#18221D' : week.accent}
                  strokeWidth={isSelected ? '2.5' : '2'}
                />
                <text
                  x={cx}
                  y="82"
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
                  y="118"
                  textAnchor="middle"
                  fill={isSelected ? '#18221D' : '#526058'}
                  fontSize="11.5"
                  fontWeight={isSelected ? '700' : '600'}
                >
                  {week.title}
                </text>
                <text
                  x={cx}
                  y="136"
                  textAnchor="middle"
                  fill={isSelected ? week.accent : '#8C968F'}
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {week.progressPercent}% DONE
                </text>
              </g>
            );
          })}

          {/* Traveling Glowing Sprint Packet */}
          <g data-sprint-packet className="packet-glow">
            <circle cx="110" cy="78" r="12" fill="#C25934" fillOpacity="0.28" />
            <circle cx="110" cy="78" r="5.5" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.8" />
          </g>
        </svg>

        {/* 4 Interactive Dynamic Hover/Click Week Cards */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SPRINT_WEEKS.map((week, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={week.weekLabel}
                type="button"
                data-sprint-card
                onClick={() => setSelectedIndex(idx)}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-[#1B5E3C] ${
                  isSelected
                    ? 'border-[#18221D] bg-[#18221D] text-white shadow-lg'
                    : 'border-[#DFD7C8] bg-[#FAF8F3] text-[#18221D] hover:border-[#1B5E3C] hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`tabular-nums-mono text-xs font-bold ${
                        isSelected ? 'text-[#FDE68A]' : 'text-[#C25934]'
                      }`}
                    >
                      {week.weekLabel}
                    </span>
                    <span
                      className={`tabular-nums-mono text-[10px] font-semibold ${
                        isSelected ? 'text-[#6EE7B7]' : 'text-[#6B766F]'
                      }`}
                    >
                      {week.progressPercent}%
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-sm font-bold">
                    {week.title}
                  </h3>
                </div>

                {/* Dynamic mini progress bar */}
                <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-black/10">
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

        {/* Dynamic Active Week Deliverable Spotlight */}
        <div
          key={activeWeek.weekLabel}
          className="mt-4 flex flex-col gap-3 rounded-xl border border-[#DFD7C8] bg-[#FAF8F3] p-4 sm:flex-row sm:items-center sm:justify-between transition-colors"
        >
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Zap className="h-4 w-4 text-[#C25934]" aria-hidden="true" />
              <p className="text-xs font-bold text-[#C25934]">
                {activeWeek.weekLabel} · {activeWeek.title}
              </p>
            </div>
            <p className="flex items-start gap-1.5 text-sm font-medium text-[#18221D]">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E3C]" aria-hidden="true" />
              <span>{activeWeek.deliverable}</span>
            </p>
            <p className="text-xs text-[#526058]">
              Sign-off: {activeWeek.signOff}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:justify-end shrink-0">
            {activeWeek.outputs.map((item) => (
              <span
                key={item}
                className="tabular-nums-mono rounded-md border border-[#DFD7C8] bg-white px-2.5 py-1 text-[11px] font-medium text-[#14492E]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}
