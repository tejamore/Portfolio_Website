import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { PROPOSAL_SCENES } from '../data/proposalScenes';
import { SceneFrame } from '../components/SceneFrame';

interface SceneProps {
  showTechnical: boolean;
  presentationMode: boolean;
  isActive?: boolean;
}

export function Scene03Solution({
  showTechnical,
  presentationMode,
  isActive = true,
}: SceneProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const wrapperLayer = svg.querySelector('[data-part="wrapper-layer"]');
      const bridgeArrows = svg.querySelectorAll('[data-part="bridge-arrow"]');
      const lockShield = svg.querySelector('[data-part="readonly-badge"]');
      const packets = svg.querySelectorAll('[data-part="sync-packet"]');

      const buildTimeline = (scrubConfig?: gsap.plugins.ScrollTriggerStaticVars) => {
        const tl = gsap.timeline(
          scrubConfig ? { scrollTrigger: scrubConfig } : undefined
        );

        tl.fromTo(
          wrapperLayer,
          { x: 200, y: -26, opacity: 0.1 },
          { x: 0, y: 0, opacity: 1, duration: 1, ease: 'power2.out' },
          0
        )
          .fromTo(
            bridgeArrows,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.55, stagger: 0.1, ease: 'power2.out' },
            0.55
          )
          .fromTo(
            lockShield,
            { opacity: 0, scale: 0.85, transformOrigin: 'center center' },
            { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.4)' },
            0.75
          );

        return tl;
      };

      if (presentationMode) {
        if (isActive) buildTimeline();
      } else {
        buildTimeline({
          trigger: svg,
          start: 'top 82%',
          end: 'center 42%',
          scrub: 0.75,
        });
      }

      packets.forEach((pkt, idx) => {
        gsap.fromTo(
          pkt,
          { y: 26, opacity: 0 },
          {
            y: -34,
            opacity: 1,
            duration: 1.7,
            delay: idx * 0.45,
            repeat: -1,
            ease: 'power1.inOut',
          }
        );
      });
    }, svgRef);

    return () => ctx.revert();
  }, [isActive, presentationMode]);

  return (
    <SceneFrame
      scene={PROPOSAL_SCENES[1]}
      headline="ERP Wrapper · Two Industry Tracks."
      showTechnical={showTechnical}
      presentationMode={presentationMode}
    >
      <div className="rounded-2xl border border-[#DFD7C8] bg-white p-3 sm:p-5">
        <svg
          ref={svgRef}
          viewBox="0 0 720 420"
          fill="none"
          role="img"
          aria-label="Scroll-driven diagram showing the Nhurdel ERP Wrapper with Manufacturing and Real Estate options sliding over an untouched existing ERP"
          className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
        >
          <path d="M0 140 H720 M0 280 H720" stroke="#EFEAE0" strokeWidth="1" />
          <path d="M180 0 V420 M360 0 V420 M540 0 V420" stroke="#EFEAE0" strokeWidth="1" />

          {/* TOP SLIDING WRAPPER LAYER WITH 2 INDUSTRY OPTIONS */}
          <g data-part="wrapper-layer">
            <rect x="64" y="42" width="592" height="142" rx="14" fill="#18221D" />
            <text x="88" y="70" fill="#B8D4C5" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
              NHURDEL ERP WRAPPER · PICK YOUR INDUSTRY TRACK
            </text>

            {/* Track 1: Manufacturing */}
            <g transform="translate(88, 86)">
              <rect width="264" height="78" rx="10" fill="#2A2418" stroke="#D97706" strokeWidth="1.6" />
              <text x="16" y="25" fill="#FBBF24" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                OPTION 01 · MANUFACTURING
              </text>
              <text x="16" y="48" fill="#FFFFFF" fontSize="14.5" fontWeight="700">
                Sales Order → Delivery Challan
              </text>
              <text x="16" y="66" fill="#D6CFC2" fontSize="10.5">
                Stock · Production · QC · Dispatch
              </text>
            </g>

            {/* Track 2: Real Estate */}
            <g transform="translate(368, 86)">
              <rect width="264" height="78" rx="10" fill="#143726" stroke="#1B5E3C" strokeWidth="1.6" />
              <text x="16" y="25" fill="#86EFAC" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                OPTION 02 · REAL ESTATE
              </text>
              <text x="16" y="48" fill="#FFFFFF" fontSize="14.5" fontWeight="700">
                Plots → Collections &amp; Projects
              </text>
              <text x="16" y="66" fill="#C7DDD0" fontSize="10.5">
                Site Map · Instalments · Redevelopment
              </text>
            </g>
          </g>

          {/* MIDDLE READ-ONLY SYNC BRIDGE */}
          <g>
            {[200, 360, 520].map((cx) => (
              <g key={cx} data-part="bridge-arrow">
                <line
                  x1={cx}
                  y1="264"
                  x2={cx}
                  y2="188"
                  stroke="#1B5E3C"
                  strokeOpacity="0.35"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <path
                  d={`M${cx - 6} 198 L${cx} 188 L${cx + 6} 198`}
                  stroke="#1B5E3C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <g data-part="sync-packet" className="packet-glow">
                  <circle cx={cx} cy="228" r="9" fill="#C25934" fillOpacity="0.22" />
                  <circle cx={cx} cy="228" r="4.8" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.5" />
                </g>
              </g>
            ))}

            <g data-part="readonly-badge">
              <rect x="256" y="210" width="208" height="30" rx="8" fill="#FFFFFF" stroke="#C25934" strokeWidth="1.4" />
              <text
                x="360"
                y="229"
                textAnchor="middle"
                fill="#A54725"
                fontSize="11"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
              >
                Read-only sync · Zero edits
              </text>
            </g>
          </g>

          {/* BOTTOM ANCHORED EXISTING ERP */}
          <g>
            <rect x="64" y="268" width="592" height="114" rx="14" fill="#EFEAE0" stroke="#C5BBA8" strokeWidth="1.75" />
            <text x="90" y="298" fill="#526058" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
              ANCHORED · UNTOUCHED
            </text>
            <text x="90" y="326" fill="#18221D" fontSize="19" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Existing ERP (Tally / SAP / Marg / SQL)
            </text>
            <text x="90" y="352" fill="#526058" fontSize="13">
              Accounts, billing, GST, and ledgers stay unchanged.
            </text>
          </g>
        </svg>
      </div>
    </SceneFrame>
  );
}
