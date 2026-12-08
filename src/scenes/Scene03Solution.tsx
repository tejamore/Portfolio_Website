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
          { x: 210, y: -28, opacity: 0.1 },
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

      // Continuous calm upward read-only data packets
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
      scene={PROPOSAL_SCENES[2]}
      headline="Keep your ERP untouched."
      showTechnical={showTechnical}
      presentationMode={presentationMode}
    >
      <div className="rounded-2xl border border-[#DFD7C8] bg-white p-3 sm:p-5">
        <svg
          ref={svgRef}
          viewBox="0 0 640 420"
          fill="none"
          role="img"
          aria-label="Scroll-driven diagram showing the Nhurdel wrapper layer sliding cleanly over an untouched existing ERP"
          className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
        >
          <path d="M0 140 H640 M0 280 H640" stroke="#EFEAE0" strokeWidth="1" />
          <path d="M160 0 V420 M320 0 V420 M480 0 V420" stroke="#EFEAE0" strokeWidth="1" />

          {/* TOP SLIDING LAYER: Nhurdel Wrapper */}
          <g data-part="wrapper-layer">
            <rect x="86" y="52" width="468" height="128" rx="14" fill="#1B5E3C" fillOpacity="0.08" />
            <rect x="78" y="44" width="468" height="128" rx="14" fill="#1B5E3C" stroke="#14492E" strokeWidth="1.75" />

            <text x="104" y="76" fill="#E8F1EC" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
              NEW WRAPPER LAYER
            </text>
            <text x="104" y="102" fill="#FFFFFF" fontSize="19" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Dashboards, Plots &amp; Alerts
            </text>

            <g transform="translate(104, 120)">
              <rect x="0" y="0" width="96" height="34" rx="6" fill="#FFFFFF" fillOpacity="0.14" />
              <text x="16" y="21" fill="#FFFFFF" fontSize="11.5" fontWeight="500">
                Plot Map
              </text>
              <rect x="106" y="0" width="96" height="34" rx="6" fill="#FFFFFF" fillOpacity="0.14" />
              <text x="118" y="21" fill="#FFFFFF" fontSize="11.5" fontWeight="500">
                Collections
              </text>
              <rect x="212" y="0" width="96" height="34" rx="6" fill="#FFFFFF" fillOpacity="0.14" />
              <text x="228" y="21" fill="#FFFFFF" fontSize="11.5" fontWeight="500">
                Projects
              </text>
              <rect x="318" y="0" width="98" height="34" rx="6" fill="#C25934" />
              <text x="344" y="21" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
                Alerts
              </text>
            </g>
          </g>

          {/* MIDDLE READ-ONLY SYNC BRIDGE */}
          <g>
            {[190, 320, 450].map((cx) => (
              <g key={cx} data-part="bridge-arrow">
                <line
                  x1={cx}
                  y1="258"
                  x2={cx}
                  y2="178"
                  stroke="#1B5E3C"
                  strokeOpacity="0.35"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <path
                  d={`M${cx - 6} 188 L${cx} 178 L${cx + 6} 188`}
                  stroke="#1B5E3C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <g data-part="sync-packet" className="packet-glow">
                  <circle cx={cx} cy="222" r="9" fill="#C25934" fillOpacity="0.22" />
                  <circle cx={cx} cy="222" r="4.8" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.5" />
                </g>
              </g>
            ))}

            <g data-part="readonly-badge">
              <rect x="218" y="204" width="204" height="30" rx="8" fill="#FFFFFF" stroke="#C25934" strokeWidth="1.4" />
              <text
                x="320"
                y="223"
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
            <rect x="78" y="262" width="468" height="118" rx="14" fill="#EFEAE0" stroke="#C5BBA8" strokeWidth="1.75" />
            <text x="104" y="292" fill="#526058" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
              ANCHORED · UNCHANGED
            </text>
            <text x="104" y="320" fill="#18221D" fontSize="19" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Existing ERP System
            </text>
            <text x="104" y="346" fill="#526058" fontSize="13">
              Accounts, billing, GST, and ledgers stay exactly as today.
            </text>
          </g>
        </svg>
      </div>
    </SceneFrame>
  );
}
