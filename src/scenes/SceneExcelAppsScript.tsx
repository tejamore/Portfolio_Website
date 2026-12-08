import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { PROPOSAL_SCENES } from '../data/proposalScenes';
import { SceneFrame } from '../components/SceneFrame';

interface SceneProps {
  showTechnical: boolean;
  presentationMode: boolean;
  isActive?: boolean;
}

export function SceneExcelAppsScript({
  showTechnical,
  presentationMode,
  isActive = true,
}: SceneProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const sheetScan = svg.querySelector('[data-xl="scan"]');
      const inPacket = svg.querySelector('[data-xl="in-pkt"]');
      const scriptGear = svg.querySelector('[data-xl="gear"]');
      const pdfCard = svg.querySelector('[data-xl="pdf-card"]');
      const mailEnvelopes = svg.querySelectorAll('[data-xl="mail-env"]');
      const inboxes = svg.querySelectorAll('[data-xl="inbox"]');

      const buildTimeline = (scrubConfig?: gsap.plugins.ScrollTriggerStaticVars) => {
        const tl = gsap.timeline(
          scrubConfig ? { scrollTrigger: scrubConfig } : undefined
        );

        tl.fromTo(sheetScan, { y: 0 }, { y: 112, duration: 0.7, ease: 'none' }, 0)
          .fromTo(
            inPacket,
            { x: 0, opacity: 0 },
            { x: 96, opacity: 1, duration: 0.65, ease: 'power1.inOut' },
            0.2
          )
          .to(inPacket, { opacity: 0, duration: 0.15 }, 0.85)
          .fromTo(
            scriptGear,
            { rotation: 0, transformOrigin: 'center center' },
            { rotation: 360, duration: 1.0, ease: 'none' },
            0.55
          )
          .fromTo(
            pdfCard,
            { y: 16, opacity: 0.15, scale: 0.9, transformOrigin: 'center center' },
            { y: 0, opacity: 1, scale: 1, duration: 0.55, ease: 'power2.out' },
            0.95
          )
          .fromTo(
            mailEnvelopes,
            { x: 0, opacity: 0 },
            { x: 86, opacity: 1, duration: 0.65, stagger: 0.12, ease: 'power2.out' },
            1.25
          )
          .fromTo(
            inboxes,
            { x: -12, opacity: 0.25 },
            { x: 0, opacity: 1, duration: 0.5, stagger: 0.12, ease: 'power2.out' },
            1.45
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
      scene={PROPOSAL_SCENES[7]}
      headline="Excel reporting & Apps Script mail."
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
          aria-label="Scroll-animated Excel and Google Apps Script workflow converting spreadsheets into formatted reports and automatically emailing management, staff, and clients"
          className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
        >
          <path d="M0 130 H880 M0 260 H880" stroke="#EFEAE0" strokeWidth="1" />

          {/* STAGE 1: EXCEL / GOOGLE SHEETS */}
          <g transform="translate(32, 76)">
            <rect width="194" height="238" rx="12" fill="#FFFFFF" stroke="#1B5E3C" strokeWidth="1.5" />
            <rect width="194" height="38" rx="12" fill="#E8F1EC" />
            <text x="16" y="24" fill="#14492E" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              01 · EXCEL / SHEETS
            </text>

            {/* Spreadsheet grid */}
            <g transform="translate(16, 56)">
              <rect width="162" height="156" rx="6" fill="#FAF8F3" stroke="#DFD7C8" />
              <line x1="64" y1="0" x2="64" y2="156" stroke="#EFEAE0" />
              <line x1="116" y1="0" x2="116" y2="156" stroke="#EFEAE0" />
              <line x1="0" y1="32" x2="162" y2="32" stroke="#EFEAE0" />
              <line x1="0" y1="64" x2="162" y2="64" stroke="#EFEAE0" />
              <line x1="0" y1="96" x2="162" y2="96" stroke="#EFEAE0" />
              <line x1="0" y1="128" x2="162" y2="128" stroke="#EFEAE0" />

              <text x="8" y="21" fill="#14492E" fontSize="10" fontWeight="700">Order</text>
              <text x="72" y="21" fill="#14492E" fontSize="10" fontWeight="700">Status</text>
              <text x="122" y="21" fill="#14492E" fontSize="10" fontWeight="700">Due</text>

              <text x="8" y="52" fill="#3D4A43" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">SO-408</text>
              <text x="72" y="52" fill="#1B5E3C" fontSize="9.5">Challan</text>
              <text x="122" y="52" fill="#3D4A43" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">₹4.2L</text>

              <text x="8" y="84" fill="#3D4A43" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">Plot C4</text>
              <text x="72" y="84" fill="#C25934" fontSize="9.5">Late 9d</text>
              <text x="122" y="84" fill="#C25934" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">₹8.2L</text>

              <text x="8" y="116" fill="#3D4A43" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">CRCA</text>
              <text x="72" y="116" fill="#D97706" fontSize="9.5">Low</text>
              <text x="122" y="116" fill="#3D4A43" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">420kg</text>

              <text x="8" y="146" fill="#3D4A43" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">SO-411</text>
              <text x="72" y="146" fill="#1B5E3C" fontSize="9.5">QC OK</text>
              <text x="122" y="146" fill="#3D4A43" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">₹2.8L</text>

              {/* Moving spreadsheet row extractor */}
              <rect data-xl="scan" x="2" y="34" width="158" height="26" rx="4" fill="#1B5E3C" fillOpacity="0.16" stroke="#1B5E3C" strokeWidth="1.2" />
            </g>
          </g>

          {/* CONDUIT 1 -> 2 */}
          <line x1="226" y1="195" x2="322" y2="195" stroke="#1B5E3C" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M314 189 L322 195 L314 201" stroke="#1B5E3C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <g data-xl="in-pkt" className="packet-glow">
            <circle cx="228" cy="195" r="9" fill="#1B5E3C" fillOpacity="0.24" />
            <circle cx="228" cy="195" r="5" fill="#1B5E3C" stroke="#FFFFFF" strokeWidth="1.6" />
          </g>

          {/* STAGE 2: GOOGLE APPS SCRIPT ENGINE */}
          <g transform="translate(326, 86)">
            <rect width="204" height="218" rx="12" fill="#18221D" />
            <text x="18" y="28" fill="#FDE68A" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              02 · APPS SCRIPT
            </text>
            <text x="18" y="48" fill="#B8D4C5" fontSize="10.5">
              Trigger: 08:30 AM Daily
            </text>

            {/* Rotating Apps Script Gear */}
            <g transform="translate(102, 102)">
              <g data-xl="gear">
                <circle cx="0" cy="0" r="28" stroke="#C25934" strokeWidth="2.4" strokeDasharray="8 5" />
                <circle cx="0" cy="0" r="15" fill="#1B5E3C" stroke="#E8F1EC" strokeWidth="1.5" />
                <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                  JS
                </text>
              </g>
            </g>

            {/* Generated PDF / HTML Report Card */}
            <g data-xl="pdf-card" transform="translate(22, 148)">
              <rect width="160" height="50" rx="8" fill="#FFFFFF" />
              <rect x="12" y="12" width="32" height="26" rx="4" fill="#F9ECE6" />
              <text x="28" y="29" textAnchor="middle" fill="#C25934" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                PDF
              </text>
              <text x="54" y="23" fill="#18221D" fontSize="11" fontWeight="700">
                Daily Brief
              </text>
              <text x="54" y="38" fill="#526058" fontSize="9.5">
                Auto-formatted HTML
              </text>
            </g>
          </g>

          {/* BRANCHING MAIL CONDUITS */}
          <path d="M530 140 H626" stroke="#1B5E3C" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M530 195 H626" stroke="#D97706" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M530 250 H626" stroke="#C25934" strokeWidth="2" strokeDasharray="5 4" />

          {/* Flying Mail Envelopes */}
          {[
            { y: 140, color: '#1B5E3C' },
            { y: 195, color: '#D97706' },
            { y: 250, color: '#C25934' },
          ].map((env) => (
            <g key={env.y} data-xl="mail-env" transform={`translate(534, ${env.y - 10})`}>
              <rect width="26" height="20" rx="4" fill={env.color} stroke="#FFFFFF" strokeWidth="1.5" />
              <path d="M3 4 L13 12 L23 4" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}

          {/* STAGE 3: 3 RECIPIENT INBOXES */}
          <g transform="translate(634, 46)">
            <g data-xl="inbox">
              <rect width="214" height="86" rx="10" fill="#FFFFFF" stroke="#1B5E3C" strokeWidth="1.5" />
              <text x="16" y="26" fill="#14492E" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                DIRECTOR MAIL
              </text>
              <text x="16" y="48" fill="#18221D" fontSize="13.5" fontWeight="700">
                Morning Summary PDF
              </text>
              <text x="16" y="68" fill="#526058" fontSize="10.5">
                Orders · Collections · Stock
              </text>
            </g>

            <g data-xl="inbox" transform="translate(0, 106)">
              <rect width="214" height="86" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.5" />
              <text x="16" y="26" fill="#92400E" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                ACCOUNTS &amp; DISPATCH
              </text>
              <text x="16" y="48" fill="#18221D" fontSize="13.5" fontWeight="700">
                Action Sheet Mail
              </text>
              <text x="16" y="68" fill="#526058" fontSize="10.5">
                Pending Challans · Ageing
              </text>
            </g>

            <g data-xl="inbox" transform="translate(0, 212)">
              <rect width="214" height="86" rx="10" fill="#FFFFFF" stroke="#C25934" strokeWidth="1.5" />
              <text x="16" y="26" fill="#A54725" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                CLIENTS &amp; BUYERS
              </text>
              <text x="16" y="48" fill="#18221D" fontSize="13.5" fontWeight="700">
                Auto Reminder Mail
              </text>
              <text x="16" y="68" fill="#526058" fontSize="10.5">
                Dispatch Copy · Due Notice
              </text>
            </g>
          </g>
        </svg>
      </div>
    </SceneFrame>
  );
}
