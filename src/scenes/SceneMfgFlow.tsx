import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { PROPOSAL_SCENES } from '../data/proposalScenes';
import { SceneFrame } from '../components/SceneFrame';

interface SceneProps {
  showTechnical: boolean;
  presentationMode: boolean;
  isActive?: boolean;
}

const STATIONS = [
  { num: '01', title: 'Sales Order', code: 'SO #408', sub: '180 pcs', x: 30, tone: 'green' },
  { num: '02', title: 'Raw Material', code: 'CRCA Coil', sub: 'Low: 420 kg', x: 168, tone: 'alert' },
  { num: '03', title: 'Production', code: 'Press #2', sub: 'Batch 180', x: 306, tone: 'amber' },
  { num: '04', title: 'Quality Check', code: '96.6% OK', sub: '6 rejected', x: 444, tone: 'green' },
  { num: '05', title: 'Dispatch Bay', code: 'Packed', sub: 'MH-12-PQ', x: 582, tone: 'amber' },
  { num: '06', title: 'Delivery Challan', code: 'DC #194', sub: 'Issued', x: 720, tone: 'green' },
] as const;

export function SceneMfgFlow({
  showTechnical,
  presentationMode,
  isActive = true,
}: SceneProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const progressLine = svg.querySelector('[data-mfg="track-progress"]');
      const orderPacket = svg.querySelector('[data-mfg="order-packet"]');
      const nodes = svg.querySelectorAll('[data-mfg="station"]');
      const gear = svg.querySelector('[data-mfg="prod-gear"]');
      const qcBar = svg.querySelector('[data-mfg="qc-bar"]');
      const challanStamp = svg.querySelector('[data-mfg="challan-stamp"]');
      const metrics = svg.querySelectorAll('[data-mfg="metric-card"]');

      const buildTimeline = (scrubConfig?: gsap.plugins.ScrollTriggerStaticVars) => {
        const tl = gsap.timeline(
          scrubConfig ? { scrollTrigger: scrubConfig } : undefined
        );

        tl.fromTo(
          progressLine,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 1.8, ease: 'none' },
          0
        )
          .fromTo(
            orderPacket,
            { x: 0 },
            { x: 690, duration: 1.8, ease: 'none' },
            0
          )
          .fromTo(
            nodes,
            { y: 14, opacity: 0.25 },
            { y: 0, opacity: 1, duration: 0.45, stagger: 0.24, ease: 'power2.out' },
            0
          )
          .fromTo(
            gear,
            { rotation: 0, transformOrigin: 'center center' },
            { rotation: 360, duration: 1.4, ease: 'none' },
            0.35
          )
          .fromTo(
            qcBar,
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, duration: 0.55, ease: 'power2.out' },
            0.85
          )
          .fromTo(
            challanStamp,
            { scale: 0.4, opacity: 0, transformOrigin: 'center center' },
            { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.6)' },
            1.45
          )
          .fromTo(
            metrics,
            { y: 16, opacity: 0.2 },
            { y: 0, opacity: 1, duration: 0.5, stagger: 0.14, ease: 'power2.out' },
            0.65
          );

        return tl;
      };

      if (presentationMode) {
        if (isActive) buildTimeline();
      } else {
        buildTimeline({
          trigger: svg,
          start: 'top 78%',
          end: 'bottom 34%',
          scrub: 0.8,
        });
      }
    }, svgRef);

    return () => ctx.revert();
  }, [isActive, presentationMode]);

  return (
    <SceneFrame
      scene={PROPOSAL_SCENES[3]}
      headline="Manufacturing · Sales Order to Delivery Challan."
      sampleNote="Sample data"
      showTechnical={showTechnical}
      presentationMode={presentationMode}
    >
      <div className="rounded-2xl border border-[#DFD7C8] bg-white p-3 sm:p-5">
        <svg
          ref={svgRef}
          viewBox="0 0 880 390"
          fill="none"
          role="img"
          aria-label="Scroll-animated manufacturing pipeline from Sales Order through Raw Material, Production, Quality Check, Dispatch Bay, to Delivery Challan"
          className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
        >
          {/* Blueprint guide grid */}
          <path d="M0 120 H880 M0 250 H880" stroke="#EFEAE0" strokeWidth="1" />

          {/* Main Conveyor Spine */}
          <line x1="94" y1="62" x2="784" y2="62" stroke="#DFD7C8" strokeWidth="3.5" strokeLinecap="round" />
          <line
            data-mfg="track-progress"
            x1="94"
            y1="62"
            x2="784"
            y2="62"
            stroke="#D97706"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* 6 Flow Stations */}
          {STATIONS.map((s) => {
            const borderColor =
              s.tone === 'alert'
                ? '#C25934'
                : s.tone === 'amber'
                  ? '#D97706'
                  : '#1B5E3C';
            const headerFill =
              s.tone === 'alert'
                ? '#F9ECE6'
                : s.tone === 'amber'
                  ? '#FEF3C7'
                  : '#E8F1EC';
            const headerInk =
              s.tone === 'alert'
                ? '#A54725'
                : s.tone === 'amber'
                  ? '#92400E'
                  : '#14492E';

            return (
              <g key={s.num} data-mfg="station">
                {/* Node dot on conveyor */}
                <circle cx={s.x + 64} cy="62" r="6" fill="#FFFFFF" stroke={borderColor} strokeWidth="2.4" />
                <line x1={s.x + 64} y1="68" x2={s.x + 64} y2="92" stroke={borderColor} strokeWidth="1.5" strokeDasharray="3 3" />

                {/* Station Card */}
                <g transform={`translate(${s.x}, 92)`}>
                  <rect width="128" height="148" rx="10" fill="#FFFFFF" stroke={borderColor} strokeWidth="1.5" />
                  <rect width="128" height="32" rx="10" fill={headerFill} />
                  <text x="12" y="20" fill={headerInk} fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    {s.num} · {s.title.split(' ')[0].toUpperCase()}
                  </text>

                  <text x="12" y="54" fill="#18221D" fontSize="12" fontWeight="700">
                    {s.title}
                  </text>
                  <text x="12" y="74" fill={headerInk} fontSize="12.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    {s.code}
                  </text>

                  {/* Station-specific mini visual */}
                  {s.num === '01' && (
                    <g transform="translate(12, 88)">
                      <rect width="104" height="10" rx="3" fill="#E8F1EC" />
                      <rect y="16" width="76" height="10" rx="3" fill="#EFEAE0" />
                    </g>
                  )}
                  {s.num === '02' && (
                    <g transform="translate(12, 88)">
                      <rect width="104" height="12" rx="4" fill="#EFEAE0" />
                      <rect width="28" height="12" rx="4" fill="#C25934" />
                      <line x1="42" y1="-3" x2="42" y2="15" stroke="#C25934" strokeWidth="1.4" strokeDasharray="2 2" />
                    </g>
                  )}
                  {s.num === '03' && (
                    <g transform="translate(64, 102)">
                      <g data-mfg="prod-gear">
                        <circle cx="0" cy="0" r="16" stroke="#D97706" strokeWidth="2.2" strokeDasharray="6 4" />
                        <circle cx="0" cy="0" r="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
                      </g>
                    </g>
                  )}
                  {s.num === '04' && (
                    <g transform="translate(12, 92)">
                      <rect width="104" height="12" rx="4" fill="#EFEAE0" />
                      <rect data-mfg="qc-bar" width="96" height="12" rx="4" fill="#1B5E3C" />
                    </g>
                  )}
                  {s.num === '05' && (
                    <g transform="translate(12, 86)">
                      <rect x="0" y="6" width="26" height="22" rx="3" fill="#FEF3C7" stroke="#D97706" />
                      <rect x="32" y="6" width="26" height="22" rx="3" fill="#FEF3C7" stroke="#D97706" />
                      <rect x="64" y="6" width="34" height="22" rx="3" fill="#E8F1EC" stroke="#1B5E3C" />
                    </g>
                  )}
                  {s.num === '06' && (
                    <g data-mfg="challan-stamp" transform="translate(64, 102)">
                      <circle cx="0" cy="0" r="17" fill="#1B5E3C" />
                      <path d="M-7 0 L-2 5 L8 -5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  )}

                  <text x="12" y="136" fill="#526058" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                    {s.sub}
                  </text>
                </g>
              </g>
            );
          })}

          {/* Traveling Glowing Manufacturing Order Packet */}
          <g data-mfg="order-packet" className="packet-glow">
            <circle cx="94" cy="62" r="13" fill="#D97706" fillOpacity="0.24" />
            <circle cx="94" cy="62" r="6.5" fill="#C25934" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="94" cy="62" r="2.2" fill="#FFFBEB" />
          </g>

          {/* Bottom 3 Live Shop-Floor Alert Strips */}
          <g transform="translate(30, 272)">
            <g data-mfg="metric-card">
              <rect width="260" height="90" rx="10" fill="#FFFFFF" stroke="#C25934" strokeWidth="1.4" />
              <text x="18" y="28" fill="#A54725" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                LOW-STOCK ALERT
              </text>
              <text x="18" y="54" fill="#18221D" fontSize="15" fontWeight="700">
                CRCA 1.2mm · 420 kg
              </text>
              <text x="18" y="74" fill="#526058" fontSize="11">
                Below 500 kg reorder level
              </text>
            </g>

            <g data-mfg="metric-card" transform="translate(280, 0)">
              <rect width="260" height="90" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.4" />
              <text x="18" y="28" fill="#92400E" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                MACHINE &amp; REJECTION
              </text>
              <text x="18" y="54" fill="#18221D" fontSize="15" fontWeight="700">
                Downtime 18m · Rej 3.4%
              </text>
              <text x="18" y="74" fill="#526058" fontSize="11">
                Press #2 die alignment logged
              </text>
            </g>

            <g data-mfg="metric-card" transform="translate(560, 0)">
              <rect width="260" height="90" rx="10" fill="#FFFFFF" stroke="#1B5E3C" strokeWidth="1.4" />
              <text x="18" y="28" fill="#14492E" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                PENDING DISPATCH &amp; CHALLAN
              </text>
              <text x="18" y="54" fill="#18221D" fontSize="15" fontWeight="700">
                03 Pending · DC #194 Ready
              </text>
              <text x="18" y="74" fill="#526058" fontSize="11">
                Auto-linked to final invoice
              </text>
            </g>
          </g>
        </svg>
      </div>
    </SceneFrame>
  );
}
