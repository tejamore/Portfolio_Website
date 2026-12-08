import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { PROPOSAL_SCENES } from '../data/proposalScenes';
import { SceneFrame } from '../components/SceneFrame';

interface SceneProps {
  showTechnical: boolean;
  presentationMode: boolean;
  isActive?: boolean;
}

const FUNNEL = [
  { stage: 'Enquiries', count: 148, width: 320, fill: '#1B5E3C' },
  { stage: 'Site Visits', count: 64, width: 224, fill: '#2F7A53' },
  { stage: 'Bookings', count: 22, width: 142, fill: '#4E9470' },
  { stage: 'On-Time Paid', count: 18, width: 112, fill: '#C25934' },
];

const MILESTONES = [
  { unit: 'Wing A · 402', label: 'Allotment', amount: '₹5.0 L', state: 'Received', tone: 'green' },
  { unit: 'Plot A-02', label: '2nd Instalment', amount: '₹6.5 L', state: 'Due 5d', tone: 'muted' },
  { unit: 'Plot C-04', label: 'Plinth Slab', amount: '₹8.2 L', state: 'Overdue 9d', tone: 'alert' },
];

export function Scene06SalesCollections({
  showTechnical,
  presentationMode,
  isActive = true,
}: SceneProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const bars = root.querySelectorAll('[data-funnel-bar]');
      const rows = root.querySelectorAll('[data-milestone-row]');
      const alertRing = root.querySelector('[data-overdue-highlight]');

      const buildTimeline = (scrubConfig?: gsap.plugins.ScrollTriggerStaticVars) => {
        const tl = gsap.timeline(
          scrubConfig ? { scrollTrigger: scrubConfig } : undefined
        );

        tl.fromTo(
          bars,
          { scaleX: 0.08, opacity: 0.25, transformOrigin: 'left center' },
          { scaleX: 1, opacity: 1, duration: 0.75, stagger: 0.12, ease: 'power2.out' },
          0
        )
          .fromTo(
            rows,
            { y: 16, opacity: 0.15 },
            { y: 0, opacity: 1, duration: 0.55, stagger: 0.14, ease: 'power2.out' },
            0.35
          )
          .fromTo(
            alertRing,
            { scale: 0.96, opacity: 0.5, transformOrigin: 'center center' },
            { scale: 1, opacity: 1, duration: 0.45, ease: 'power2.out' },
            0.75
          );

        return tl;
      };

      if (presentationMode) {
        if (isActive) buildTimeline();
      } else {
        buildTimeline({
          trigger: root,
          start: 'top 80%',
          end: 'center 38%',
          scrub: 0.7,
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [isActive, presentationMode]);

  return (
    <SceneFrame
      scene={PROPOSAL_SCENES[5]}
      headline="Sales & collections."
      sampleNote="Sample data"
      showTechnical={showTechnical}
      presentationMode={presentationMode}
    >
      <div
        ref={rootRef}
        className="rounded-2xl border border-[#DFD7C8] bg-white p-4 sm:p-6"
      >
        <div className="mb-3 flex items-center justify-between text-xs text-[#526058]">
          <span className="font-semibold text-[#18221D]">Sales Funnel &amp; Collections</span>
          <span className="tabular-nums-mono text-[11px]">Sample data</span>
        </div>

        <svg
          viewBox="0 0 560 162"
          fill="none"
          role="img"
          aria-label="Scroll-animated horizontal sales funnel showing enquiries, visits, bookings, and paid instalments"
          className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3] p-3"
        >
          {FUNNEL.map((row, idx) => {
            const y = 12 + idx * 38;
            return (
              <g key={row.stage} transform={`translate(0, ${y})`}>
                <text x="8" y="19" fill="#3D4A43" fontSize="12.5" fontWeight="600">
                  {row.stage}
                </text>
                <rect x="148" y="3" width="330" height="24" rx="5" fill="#EFEAE0" />
                <rect
                  data-funnel-bar
                  x="148"
                  y="3"
                  width={row.width}
                  height="24"
                  rx="5"
                  fill={row.fill}
                />
                <text
                  x="548"
                  y="20"
                  textAnchor="end"
                  fill="#18221D"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {row.count}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Payment timeline strip */}
        <div className="mt-4 divide-y divide-[#EFEAE0] rounded-xl border border-[#EFEAE0] overflow-hidden">
          {MILESTONES.map((m) => (
            <div
              key={m.unit}
              data-milestone-row
              {...(m.tone === 'alert' ? { 'data-overdue-highlight': true } : {})}
              className={`flex items-center justify-between gap-4 px-4 py-3.5 ${
                m.tone === 'alert' ? 'bg-[#F9ECE6]' : 'bg-white'
              }`}
            >
              <div>
                <span className="text-sm font-semibold text-[#18221D]">{m.unit}</span>
                <span className="ml-2 text-xs text-[#526058]">{m.label}</span>
              </div>
              <div className="flex items-center gap-4 text-xs sm:text-sm">
                <span className="tabular-nums-mono font-semibold text-[#18221D]">
                  {m.amount}
                </span>
                <span
                  className={`font-semibold whitespace-nowrap ${
                    m.tone === 'alert'
                      ? 'text-[#C25934]'
                      : m.tone === 'green'
                        ? 'text-[#1B5E3C]'
                        : 'text-[#526058]'
                  }`}
                >
                  {m.state}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SceneFrame>
  );
}
