import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { PROPOSAL_SCENES } from '../data/proposalScenes';
import { SceneFrame } from '../components/SceneFrame';

interface SceneProps {
  showTechnical: boolean;
  presentationMode: boolean;
  isActive?: boolean;
}

export function SceneChatbot({
  showTechnical,
  presentationMode,
  isActive = true,
}: SceneProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const msg1 = svg.querySelector('[data-bot="msg-1"]');
      const pulse1 = svg.querySelector('[data-bot="pulse-1"]');
      const reply1 = svg.querySelector('[data-bot="reply-1"]');
      const msg2 = svg.querySelector('[data-bot="msg-2"]');
      const pulse2 = svg.querySelector('[data-bot="pulse-2"]');
      const reply2 = svg.querySelector('[data-bot="reply-2"]');
      const botHalo = svg.querySelector('[data-bot="halo"]');

      const buildTimeline = (scrubConfig?: gsap.plugins.ScrollTriggerStaticVars) => {
        const tl = gsap.timeline(
          scrubConfig ? { scrollTrigger: scrubConfig } : undefined
        );

        tl.fromTo(msg1, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, 0)
          .fromTo(pulse1, { x: 160, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: 'none' }, 0.25)
          .to(pulse1, { x: 160, duration: 0.5, ease: 'none' }, 0.75)
          .to(pulse1, { opacity: 0, duration: 0.15 }, 1.25)
          .fromTo(
            botHalo,
            { scale: 0.85, opacity: 0.2, transformOrigin: 'center center' },
            { scale: 1.25, opacity: 0.7, duration: 0.45, yoyo: true, repeat: 1 },
            0.55
          )
          .fromTo(reply1, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 1.15)

          .fromTo(msg2, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, 1.65)
          .fromTo(pulse2, { x: 160, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: 'none' }, 1.9)
          .to(pulse2, { x: 160, duration: 0.5, ease: 'none' }, 2.4)
          .to(pulse2, { opacity: 0, duration: 0.15 }, 2.9)
          .fromTo(reply2, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 2.75);

        return tl;
      };

      if (presentationMode) {
        if (isActive) buildTimeline();
      } else {
        buildTimeline({
          trigger: svg,
          start: 'top 78%',
          end: 'bottom 32%',
          scrub: 0.8,
        });
      }
    }, svgRef);

    return () => ctx.revert();
  }, [isActive, presentationMode]);

  return (
    <SceneFrame
      scene={PROPOSAL_SCENES[8]}
      headline="Operations chatbot."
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
          aria-label="Scroll-animated Operations Chatbot querying live ERP, Manufacturing Challans, and Real Estate inventory to answer WhatsApp and Web questions instantly"
          className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
        >
          <path d="M0 130 H880 M0 260 H880" stroke="#EFEAE0" strokeWidth="1" />

          {/* LEFT: LIVE SYNCED SOURCES */}
          <g transform="translate(32, 62)">
            <rect width="186" height="266" rx="12" fill="#FFFFFF" stroke="#DFD7C8" strokeWidth="1.5" />
            <text x="16" y="28" fill="#526058" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              LIVE DATA SOURCES
            </text>

            <rect x="16" y="46" width="154" height="44" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
            <text x="28" y="66" fill="#92400E" fontSize="11" fontWeight="700">Manufacturing ERP</text>
            <text x="28" y="81" fill="#78350F" fontSize="9.5">SO · Stock · Challan</text>

            <rect x="16" y="104" width="154" height="44" rx="8" fill="#E8F1EC" stroke="#1B5E3C" strokeWidth="1.2" />
            <text x="28" y="124" fill="#14492E" fontSize="11" fontWeight="700">Real Estate DB</text>
            <text x="28" y="139" fill="#2E3B34" fontSize="9.5">Plots · Dues · Rent</text>

            <rect x="16" y="162" width="154" height="44" rx="8" fill="#FAF8F3" stroke="#C5BBA8" strokeWidth="1.2" />
            <text x="28" y="182" fill="#18221D" fontSize="11" fontWeight="700">Excel &amp; Sheets</text>
            <text x="28" y="197" fill="#526058" fontSize="9.5">Daily trackers</text>

            <text x="16" y="242" fill="#1B5E3C" fontSize="10" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
              Role-checked · Read-only
            </text>
          </g>

          {/* CONDUIT LEFT <-> BOT <-> CHAT */}
          <line x1="218" y1="195" x2="438" y2="195" stroke="#1B5E3C" strokeWidth="2" strokeDasharray="5 4" />

          {/* Moving Query Pulses */}
          <g data-bot="pulse-1" className="packet-glow">
            <circle cx="236" cy="195" r="9" fill="#D97706" fillOpacity="0.28" />
            <circle cx="236" cy="195" r="5" fill="#D97706" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>
          <g data-bot="pulse-2" className="packet-glow">
            <circle cx="236" cy="195" r="9" fill="#1B5E3C" fillOpacity="0.28" />
            <circle cx="236" cy="195" r="5" fill="#1B5E3C" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>

          {/* CENTER: NHURDEL BOT ENGINE */}
          <g transform="translate(328, 195)">
            <circle data-bot="halo" cx="0" cy="0" r="54" fill="#1B5E3C" fillOpacity="0.14" />
            <circle cx="0" cy="0" r="44" fill="#18221D" stroke="#1B5E3C" strokeWidth="2.2" />
            <text x="0" y="-4" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Nhurdel
            </text>
            <text x="0" y="14" textAnchor="middle" fill="#86EFAC" fontSize="10.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
              BOT API
            </text>
          </g>

          {/* RIGHT: WHATSAPP / WEB CHAT INTERFACE */}
          <g transform="translate(442, 32)">
            <rect width="406" height="326" rx="16" fill="#FFFFFF" stroke="#18221D" strokeWidth="1.6" />
            <rect width="406" height="44" rx="16" fill="#18221D" />
            <rect y="30" width="406" height="14" fill="#18221D" />
            <text x="20" y="28" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Nhurdel Ops Bot · WhatsApp &amp; Web
            </text>
            <text x="386" y="28" textAnchor="end" fill="#86EFAC" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Instant
            </text>

            {/* Turn 1: Manufacturing Question */}
            <g data-bot="msg-1" transform="translate(154, 62)">
              <rect width="232" height="36" rx="10" fill="#EFEAE0" />
              <text x="14" y="22" fill="#18221D" fontSize="12" fontWeight="600">
                “Status of SO #408?”
              </text>
            </g>

            {/* Turn 1: Bot Answer */}
            <g data-bot="reply-1" transform="translate(20, 108)">
              <rect width="318" height="64" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
              <text x="14" y="22" fill="#92400E" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                SO #408 · MANUFACTURING
              </text>
              <text x="14" y="40" fill="#18221D" fontSize="12" fontWeight="600">
                180 pcs packed · Challan DC #194 issued
              </text>
              <text x="14" y="55" fill="#526058" fontSize="10.5">
                Vehicle MH-12-PQ-4410 · Dispatched 10:15 AM
              </text>
            </g>

            {/* Turn 2: Real Estate Question */}
            <g data-bot="msg-2" transform="translate(134, 188)">
              <rect width="252" height="36" rx="10" fill="#EFEAE0" />
              <text x="14" y="22" fill="#18221D" fontSize="12" fontWeight="600">
                “Free plots in Phase 1?”
              </text>
            </g>

            {/* Turn 2: Bot Answer */}
            <g data-bot="reply-2" transform="translate(20, 234)">
              <rect width="332" height="64" rx="10" fill="#E8F1EC" stroke="#1B5E3C" strokeWidth="1.2" />
              <text x="14" y="22" fill="#14492E" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                PHASE 1 · REAL ESTATE
              </text>
              <text x="14" y="40" fill="#18221D" fontSize="12" fontWeight="600">
                5 plots available: A-03, A-05, B-02, B-05, C-03
              </text>
              <text x="14" y="55" fill="#2E3B34" fontSize="10.5">
                2 token holds expiring today · Sample data
              </text>
            </g>
          </g>
        </svg>
      </div>
    </SceneFrame>
  );
}
