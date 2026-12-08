import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { PROPOSAL_SCENES } from '../data/proposalScenes';
import { SceneFrame } from '../components/SceneFrame';

interface SceneProps {
  showTechnical: boolean;
  presentationMode: boolean;
  isActive?: boolean;
}

const STAGES = [
  { label: 'Demolition', pct: 100 },
  { label: 'Plinth & Podium', pct: 100 },
  { label: 'RCC Slabs (7 / 12)', pct: 58 },
  { label: 'Finishing', pct: 15 },
];

const DOCS = [
  { name: 'Society DA', status: 'Approved' },
  { name: 'IOD Approval', status: 'Approved' },
  { name: 'Plinth CC', status: 'Approved' },
  { name: 'Upper Floor CC', status: 'In Review' },
];

export function Scene07Projects({
  showTechnical,
  presentationMode,
  isActive = true,
}: SceneProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - 0.84);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const bars = root.querySelectorAll('[data-stage-bar]');
      const arc = root.querySelector('[data-consent-arc]');
      const docs = root.querySelectorAll('[data-doc-row]');

      const buildTimeline = (scrubConfig?: gsap.plugins.ScrollTriggerStaticVars) => {
        const tl = gsap.timeline(
          scrubConfig ? { scrollTrigger: scrubConfig } : undefined
        );

        tl.fromTo(
          bars,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.75, stagger: 0.12, ease: 'power2.out' },
          0
        )
          .fromTo(
            arc,
            { strokeDashoffset: circumference },
            { strokeDashoffset: targetOffset, duration: 0.9, ease: 'power2.out' },
            0.15
          )
          .fromTo(
            docs,
            { x: -12, opacity: 0.2 },
            { x: 0, opacity: 1, duration: 0.45, stagger: 0.1, ease: 'power2.out' },
            0.35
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
  }, [circumference, isActive, presentationMode, targetOffset]);

  return (
    <SceneFrame
      scene={PROPOSAL_SCENES[6]}
      headline="Projects & redevelopment."
      sampleNote="Sample data"
      showTechnical={showTechnical}
      presentationMode={presentationMode}
    >
      <div
        ref={rootRef}
        className="rounded-2xl border border-[#DFD7C8] bg-white p-4 sm:p-6"
      >
        <div className="mb-3 flex items-center justify-between text-xs text-[#526058]">
          <span className="font-semibold text-[#18221D]">Silver Oak Redevelopment</span>
          <span className="tabular-nums-mono text-[11px]">Sample data</span>
        </div>

        {/* Construction stages */}
        <div className="rounded-xl border border-[#EFEAE0] bg-[#FAF8F3] p-4 space-y-3">
          {STAGES.map((stage) => (
            <div key={stage.label}>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-medium text-[#18221D]">{stage.label}</span>
                <span className="tabular-nums-mono font-semibold text-[#1B5E3C]">
                  {stage.pct}%
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E6DFD1]">
                <div
                  data-stage-bar
                  className="h-full rounded-full bg-[#1B5E3C] will-change-transform"
                  style={{ width: `${stage.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Consents + Transit Rent | Documents */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#EFEAE0] p-4 flex flex-col justify-between gap-4">
            <div className="flex items-center gap-4">
              <svg viewBox="0 0 92 92" className="h-22 w-22 shrink-0" aria-hidden="true">
                <circle cx="46" cy="46" r={radius} fill="none" stroke="#EFEAE0" strokeWidth="7" />
                <circle
                  data-consent-arc
                  cx="46"
                  cy="46"
                  r={radius}
                  fill="none"
                  stroke="#1B5E3C"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={targetOffset}
                  transform="rotate(-90 46 46)"
                />
                <text
                  x="46"
                  y="51"
                  textAnchor="middle"
                  fill="#18221D"
                  fontSize="16"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  84%
                </text>
              </svg>
              <div>
                <p className="text-xs font-semibold text-[#18221D]">Member Consents</p>
                <p className="mt-1 text-xs text-[#526058]">42 of 50 signed</p>
              </div>
            </div>

            <div className="border-t border-[#EFEAE0] pt-3">
              <p className="text-xs font-semibold text-[#C25934]">Next Transit Rent</p>
              <p className="mt-0.5 text-sm font-semibold text-[#18221D]">
                05 May · 48 members
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#EFEAE0] p-4">
            <p className="text-xs font-semibold text-[#18221D] mb-2">Approvals</p>
            <ul className="divide-y divide-[#EFEAE0] text-xs">
              {DOCS.map((doc) => (
                <li
                  key={doc.name}
                  data-doc-row
                  className="flex items-center justify-between py-2.5"
                >
                  <span className="font-medium text-[#18221D]">{doc.name}</span>
                  <span
                    className={`font-semibold ${
                      doc.status === 'Approved' ? 'text-[#1B5E3C]' : 'text-[#C25934]'
                    }`}
                  >
                    {doc.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}
