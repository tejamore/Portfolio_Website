import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { PROPOSAL_SCENES } from '../data/proposalScenes';
import { SceneFrame } from '../components/SceneFrame';

interface SceneProps {
  showTechnical: boolean;
  presentationMode: boolean;
  isActive?: boolean;
}

const SERVER_TRAYS = [
  '01 · Auto ERP Scrape',
  '02 · Local Database',
  '03 · Live Dashboards',
  '04 · Automated Alerts',
];

export function Scene04Server({
  showTechnical,
  presentationMode,
  isActive = true,
}: SceneProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const scanBeam = svg.querySelector('[data-server="erp-scan"]');
      const scrapePacket = svg.querySelector('[data-server="scrape-packet"]');
      const topLid = svg.querySelector('[data-server="lid"]');
      const frontDoor = svg.querySelector('[data-server="door"]');
      const trays = svg.querySelectorAll('[data-server="tray"]');
      const internalPacket = svg.querySelector('[data-server="internal-packet"]');
      const outputNodes = svg.querySelectorAll('[data-server="output-node"]');
      const outPackets = svg.querySelectorAll('[data-server="out-packet"]');

      const buildTimeline = (scrubConfig?: gsap.plugins.ScrollTriggerStaticVars) => {
        const tl = gsap.timeline(
          scrubConfig ? { scrollTrigger: scrubConfig } : undefined
        );

        // 1. ERP scan beam extracts data & glowing packet enters server
        tl.fromTo(scanBeam, { y: 0 }, { y: 40, duration: 0.45, ease: 'none' }, 0)
          .fromTo(
            scrapePacket,
            { x: 0, opacity: 0 },
            { x: 74, opacity: 1, duration: 0.55, ease: 'power1.inOut' },
            0.08
          )
          .to(scrapePacket, { opacity: 0, duration: 0.15 }, 0.62)

          // 2. 3D-style office server top lid lifts and front door glides smoothly open
          .fromTo(topLid, { y: 0 }, { y: -22, duration: 0.65, ease: 'power2.out' }, 0.25)
          .fromTo(
            frontDoor,
            { x: 0, y: 0, opacity: 1 },
            { x: -108, y: 12, opacity: 0.18, duration: 0.85, ease: 'power2.out' },
            0.25
          )

          // 3. All 4 internal trays glide out sequentially while glowing packet travels down
          .fromTo(
            trays,
            { x: 0, opacity: 0.25 },
            { x: 28, opacity: 1, duration: 0.6, stagger: 0.14, ease: 'power2.out' },
            0.55
          )
          .fromTo(
            internalPacket,
            { y: 0, opacity: 0 },
            { y: 162, opacity: 1, duration: 1.0, ease: 'none' },
            0.65
          )

          // 4. Live Dashboards & Automated Alerts light up inside the office boundary
          .fromTo(
            outputNodes,
            { x: -14, opacity: 0.25 },
            { x: 0, opacity: 1, duration: 0.55, stagger: 0.12, ease: 'power2.out' },
            1.1
          )
          .fromTo(
            outPackets,
            { x: 0, opacity: 0 },
            { x: 46, opacity: 1, duration: 0.55, stagger: 0.12, ease: 'power1.out' },
            1.15
          );

        return tl;
      };

      if (presentationMode) {
        if (isActive) buildTimeline();
      } else {
        buildTimeline({
          trigger: svg,
          start: 'top 80%',
          end: 'bottom 34%',
          scrub: 0.8,
        });
      }
    }, svgRef);

    return () => ctx.revert();
  }, [isActive, presentationMode]);

  return (
    <SceneFrame
      scene={PROPOSAL_SCENES[2]}
      headline="Everything stays in-house."
      showTechnical={showTechnical}
      presentationMode={presentationMode}
    >
      <div className="rounded-2xl border border-[#DFD7C8] bg-white p-3 sm:p-5">
        <svg
          ref={svgRef}
          viewBox="0 0 680 430"
          fill="none"
          role="img"
          aria-label="Scroll-driven 3D-style SVG office server opening automatically to reveal local ERP scrape, database, dashboards, and alerts"
          className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
        >
          {/* Office perimeter */}
          <rect
            x="18"
            y="18"
            width="644"
            height="394"
            rx="16"
            fill="#FFFFFF"
            fillOpacity="0.72"
            stroke="#1B5E3C"
            strokeOpacity="0.35"
            strokeWidth="1.5"
            strokeDasharray="6 5"
          />
          <text
            x="38"
            y="44"
            fill="#14492E"
            fontSize="11"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
          >
            OFFICE NETWORK · DATA NEVER LEAVES PREMISES
          </text>

          {/* Local ERP Machine */}
          <g transform="translate(36, 154)">
            <rect width="106" height="96" rx="10" fill="#EFEAE0" stroke="#C5BBA8" strokeWidth="1.4" />
            <text x="53" y="24" textAnchor="middle" fill="#18221D" fontSize="11.5" fontWeight="700">
              Local ERP
            </text>
            <rect x="16" y="36" width="74" height="7" rx="2" fill="#D5CCB9" />
            <rect x="16" y="49" width="60" height="7" rx="2" fill="#D5CCB9" />
            <rect x="16" y="62" width="68" height="7" rx="2" fill="#D5CCB9" />
            <rect x="16" y="75" width="52" height="7" rx="2" fill="#D5CCB9" />
            <rect data-server="erp-scan" x="12" y="34" width="82" height="6" rx="3" fill="#C25934" fillOpacity="0.5" />
          </g>

          {/* LAN Conduit */}
          <line x1="142" y1="202" x2="218" y2="202" stroke="#1B5E3C" strokeWidth="2" strokeDasharray="4 3" />
          <path d="M210 196 L218 202 L210 208" stroke="#1B5E3C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="180" y="188" textAnchor="middle" fill="#526058" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            Auto-scrape
          </text>
          <g data-server="scrape-packet" className="packet-glow">
            <circle cx="148" cy="202" r="9" fill="#C25934" fillOpacity="0.25" />
            <circle cx="148" cy="202" r="4.8" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>

          {/* 3D-Style Opening Server Tower */}
          <g transform="translate(204, 76)">
            <polygon
              points="16,24 196,24 224,46 224,284 44,284 16,262"
              fill="#E8EFEA"
              stroke="#14492E"
              strokeWidth="1.5"
            />
            <rect x="28" y="46" width="182" height="226" rx="8" fill="#18221D" />
            <line x1="48" y1="68" x2="48" y2="246" stroke="#2F4538" strokeWidth="2" />

            {SERVER_TRAYS.map((label, idx) => {
              const trayY = 60 + idx * 54;
              const isAlert = idx === 3;
              return (
                <g key={label} data-server="tray">
                  <rect
                    x="42"
                    y={trayY}
                    width="224"
                    height="42"
                    rx="7"
                    fill={isAlert ? '#C25934' : idx === 0 ? '#1B5E3C' : '#FFFFFF'}
                    stroke={isAlert ? '#A54725' : '#14492E'}
                    strokeWidth="1.4"
                  />
                  <circle
                    cx="56"
                    cy={trayY + 21}
                    r="3.8"
                    fill={isAlert || idx === 0 ? '#FFF7ED' : '#1B5E3C'}
                  />
                  <text
                    x="68"
                    y={trayY + 25}
                    fill={isAlert || idx === 0 ? '#FFFFFF' : '#18221D'}
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {label}
                  </text>
                </g>
              );
            })}

            <g data-server="internal-packet" className="packet-glow">
              <circle cx="48" cy="80" r="10" fill="#C25934" fillOpacity="0.28" />
              <circle cx="48" cy="80" r="5" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.6" />
            </g>

            {/* Lifting Top Lid */}
            <g data-server="lid">
              <polygon points="16,24 196,24 224,46 44,46" fill="#1B5E3C" stroke="#14492E" strokeWidth="1.5" />
              <line x1="58" y1="35" x2="178" y2="35" stroke="#E8F1EC" strokeOpacity="0.45" strokeWidth="1.5" />
            </g>

            {/* Sliding Front Door */}
            <g data-server="door">
              <rect x="28" y="46" width="182" height="226" rx="8" fill="#14492E" stroke="#0F3521" strokeWidth="1.75" />
              <line x1="50" y1="84" x2="186" y2="84" stroke="#E8F1EC" strokeOpacity="0.3" strokeWidth="2" />
              <line x1="50" y1="98" x2="186" y2="98" stroke="#E8F1EC" strokeOpacity="0.3" strokeWidth="2" />
              <line x1="50" y1="112" x2="186" y2="112" stroke="#E8F1EC" strokeOpacity="0.3" strokeWidth="2" />
              <text x="119" y="168" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
                In-House Server
              </text>
              <text x="119" y="188" textAnchor="middle" fill="#B8D4C5" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
                LAN · ENCRYPTED
              </text>
            </g>
          </g>

          {/* Right Output Channels */}
          <g>
            <line x1="496" y1="265" x2="546" y2="216" stroke="#1B5E3C" strokeWidth="1.8" strokeDasharray="4 3" />
            <g data-server="out-packet" className="packet-glow">
              <circle cx="496" cy="240" r="5" fill="#1B5E3C" stroke="#FFFFFF" strokeWidth="1.5" />
            </g>
            <g data-server="output-node" transform="translate(546, 164)">
              <rect width="98" height="72" rx="10" fill="#E8F1EC" stroke="#1B5E3C" strokeWidth="1.5" />
              <text x="49" y="32" textAnchor="middle" fill="#14492E" fontSize="11.5" fontWeight="700">
                Dashboards
              </text>
              <text x="49" y="50" textAnchor="middle" fill="#2E3B34" fontSize="9.5">
                Wi-Fi / VPN
              </text>
            </g>

            <line x1="496" y1="316" x2="546" y2="304" stroke="#C25934" strokeWidth="1.8" strokeDasharray="4 3" />
            <g data-server="out-packet" className="packet-glow">
              <circle cx="496" cy="310" r="5" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.5" />
            </g>
            <g data-server="output-node" transform="translate(546, 266)">
              <rect width="98" height="72" rx="10" fill="#F9ECE6" stroke="#C25934" strokeWidth="1.5" />
              <text x="49" y="32" textAnchor="middle" fill="#A54725" fontSize="11.5" fontWeight="700">
                Alerts
              </text>
              <text x="49" y="50" textAnchor="middle" fill="#526058" fontSize="9.5">
                WhatsApp / Mail
              </text>
            </g>
          </g>
        </svg>
      </div>
    </SceneFrame>
  );
}
