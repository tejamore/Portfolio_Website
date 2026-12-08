import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { PROPOSAL_SCENES } from '../data/proposalScenes';
import { SceneFrame } from '../components/SceneFrame';

interface SceneProps {
  showTechnical: boolean;
  presentationMode: boolean;
  isActive?: boolean;
}

export function Scene02Questions({
  showTechnical,
  presentationMode,
  isActive = true,
}: SceneProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const cards = svg.querySelectorAll('[data-q-card]');
      const scanner = svg.querySelector('[data-move="plot-scanner"]');
      const clockHand = svg.querySelector('[data-move="clock-hand"]');
      const ledgerBar = svg.querySelector('[data-move="ledger-bar"]');
      const delayBar = svg.querySelector('[data-move="delay-bar"]');
      const packet = svg.querySelector('[data-move="waiting-packet"]');

      const buildTimeline = (scrubConfig?: gsap.plugins.ScrollTriggerStaticVars) => {
        const tl = gsap.timeline(
          scrubConfig ? { scrollTrigger: scrubConfig } : undefined
        );

        tl.fromTo(
          cards,
          { y: 28, opacity: 0.2 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.14, ease: 'power2.out' },
          0
        )
          .fromTo(
            scanner,
            { x: 0 },
            { x: 108, duration: 1.2, ease: 'sine.inOut' },
            0.15
          )
          .fromTo(
            clockHand,
            { rotation: 0, transformOrigin: '0px 0px' },
            { rotation: 300, duration: 1.2, ease: 'none' },
            0.2
          )
          .fromTo(
            ledgerBar,
            { x: 0, opacity: 0.6 },
            { x: 14, opacity: 1, duration: 0.9, ease: 'power2.out' },
            0.25
          )
          .fromTo(
            delayBar,
            { x: 0 },
            { x: 42, duration: 1.1, ease: 'power2.inOut' },
            0.3
          )
          .fromTo(
            packet,
            { x: -16, opacity: 0.5 },
            { x: 18, opacity: 1, duration: 1.1, ease: 'sine.inOut' },
            0.35
          );

        return tl;
      };

      if (presentationMode) {
        if (isActive) buildTimeline();
      } else {
        buildTimeline({
          trigger: svg,
          start: 'top 82%',
          end: 'bottom 35%',
          scrub: 0.7,
        });
      }
    }, svgRef);

    return () => ctx.revert();
  }, [isActive, presentationMode]);

  return (
    <SceneFrame
      scene={PROPOSAL_SCENES[1]}
      headline="Three daily questions."
      sampleNote="Sample data"
      showTechnical={showTechnical}
      presentationMode={presentationMode}
    >
      <div className="rounded-2xl border border-[#DFD7C8] bg-white p-3 sm:p-5">
        <svg
          ref={svgRef}
          viewBox="0 0 640 410"
          fill="none"
          role="img"
          aria-label="Scroll-animated diagram showing three daily questions: Which plots are free, Who hasn't paid, and What is delayed"
          className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
        >
          {/* Card 1: Which plots are free? */}
          <g data-q-card>
            <rect x="24" y="26" width="184" height="248" rx="12" fill="#FFFFFF" stroke="#DFD7C8" strokeWidth="1.4" />
            <text x="40" y="54" fill="#C25934" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
              01 · PLOTS
            </text>
            <text x="40" y="80" fill="#18221D" fontSize="15.5" fontWeight="700">
              Which plots
            </text>
            <text x="40" y="100" fill="#18221D" fontSize="15.5" fontWeight="700">
              are free?
            </text>

            <g transform="translate(40, 126)">
              <rect x="0" y="0" width="32" height="24" rx="4" fill="#E8F1EC" stroke="#1B5E3C" strokeOpacity="0.4" />
              <rect x="40" y="0" width="32" height="24" rx="4" fill="#F9ECE6" stroke="#C25934" strokeOpacity="0.4" />
              <rect x="80" y="0" width="32" height="24" rx="4" fill="#EFEAE0" stroke="#C5BBA8" />
              <rect x="120" y="0" width="32" height="24" rx="4" fill="#E8F1EC" stroke="#1B5E3C" strokeOpacity="0.4" />
              <rect x="0" y="34" width="32" height="24" rx="4" fill="#EFEAE0" stroke="#C5BBA8" />
              <rect x="40" y="34" width="32" height="24" rx="4" fill="#E8F1EC" stroke="#1B5E3C" strokeOpacity="0.4" />
              <rect x="80" y="34" width="32" height="24" rx="4" fill="#F9ECE6" stroke="#C25934" strokeOpacity="0.4" />
              <rect x="120" y="34" width="32" height="24" rx="4" fill="#EFEAE0" stroke="#C5BBA8" />

              <g data-move="plot-scanner">
                <rect x="-4" y="-5" width="42" height="68" rx="6" stroke="#C25934" strokeWidth="2" strokeDasharray="4 3" />
              </g>
            </g>
            <text x="40" y="250" fill="#526058" fontSize="11.5">
              Separate sheets
            </text>
          </g>

          {/* Card 2: Who hasn't paid? */}
          <g data-q-card>
            <rect x="228" y="26" width="184" height="248" rx="12" fill="#FFFFFF" stroke="#DFD7C8" strokeWidth="1.4" />
            <text x="244" y="54" fill="#C25934" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
              02 · DUES
            </text>
            <text x="244" y="80" fill="#18221D" fontSize="15.5" fontWeight="700">
              Who hasn’t
            </text>
            <text x="244" y="100" fill="#18221D" fontSize="15.5" fontWeight="700">
              paid yet?
            </text>

            <g transform="translate(244, 126)">
              <rect x="0" y="0" width="92" height="14" rx="3" fill="#EFEAE0" />
              <rect data-move="ledger-bar" x="0" y="24" width="92" height="18" rx="3" fill="#F9ECE6" stroke="#C25934" strokeWidth="1.4" />
              <text x="8" y="36" fill="#A54725" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                Overdue
              </text>
              <rect x="0" y="52" width="80" height="14" rx="3" fill="#EFEAE0" />

              <g transform="translate(130, 34)">
                <circle cx="0" cy="0" r="20" fill="#FAF8F3" stroke="#1B5E3C" strokeWidth="1.6" />
                <line x1="0" y1="0" x2="0" y2="-9" stroke="#18221D" strokeWidth="1.8" strokeLinecap="round" />
                <line
                  data-move="clock-hand"
                  x1="0"
                  y1="0"
                  x2="11"
                  y2="0"
                  stroke="#C25934"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <circle cx="0" cy="0" r="2.2" fill="#18221D" />
              </g>
            </g>
            <text x="244" y="250" fill="#526058" fontSize="11.5">
              Buried in ledgers
            </text>
          </g>

          {/* Card 3: What is delayed? */}
          <g data-q-card>
            <rect x="432" y="26" width="184" height="248" rx="12" fill="#FFFFFF" stroke="#DFD7C8" strokeWidth="1.4" />
            <text x="448" y="54" fill="#C25934" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
              03 · PROJECTS
            </text>
            <text x="448" y="80" fill="#18221D" fontSize="15.5" fontWeight="700">
              What is
            </text>
            <text x="448" y="100" fill="#18221D" fontSize="15.5" fontWeight="700">
              delayed?
            </text>

            <g transform="translate(448, 126)">
              <line x1="92" y1="-6" x2="92" y2="74" stroke="#1B5E3C" strokeWidth="1.5" strokeDasharray="3 3" />
              <rect x="0" y="2" width="82" height="14" rx="4" fill="#E8F1EC" />
              <rect x="0" y="26" width="64" height="14" rx="4" fill="#EFEAE0" />
              <g data-move="delay-bar">
                <rect x="44" y="26" width="66" height="14" rx="4" fill="#C25934" />
              </g>
              <rect x="0" y="50" width="76" height="14" rx="4" fill="#E8F1EC" />
              <text x="76" y="88" fill="#1B5E3C" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                Target
              </text>
            </g>
            <text x="448" y="250" fill="#526058" fontSize="11.5">
              Spotted late
            </text>
          </g>

          {/* Bottom bottleneck bar */}
          <path d="M116 274 V314 H524 V274" stroke="#DFD7C8" strokeWidth="1.5" />
          <line x1="320" y1="274" x2="320" y2="338" stroke="#DFD7C8" strokeWidth="1.5" />

          <rect x="166" y="338" width="308" height="48" rx="10" fill="#FFFFFF" stroke="#DFD7C8" strokeWidth="1.4" />
          <text x="192" y="366" fill="#18221D" fontSize="12.5" fontWeight="600">
            Answers trapped across ERP &amp; sheets
          </text>

          <g data-move="waiting-packet" className="packet-glow">
            <circle cx="432" cy="362" r="11" fill="#C25934" fillOpacity="0.22" />
            <circle cx="432" cy="362" r="5.5" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.6" />
          </g>
        </svg>
      </div>
    </SceneFrame>
  );
}
