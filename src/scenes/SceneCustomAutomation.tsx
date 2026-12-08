import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { CUSTOM_AUTO_SCENE } from '../data/proposalScenes';
import { SceneFrame } from '../components/SceneFrame';

interface SceneProps {
  showTechnical: boolean;
  presentationMode: boolean;
  isActive?: boolean;
}

export function SceneCustomAutomation({
  showTechnical,
  presentationMode,
  isActive = true,
}: SceneProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const rail = svg.querySelector('[data-ca-rail]');
      const pkt = svg.querySelector('[data-ca-pkt]');
      const stages = svg.querySelectorAll('[data-ca-stage]');
      const gear = svg.querySelector('[data-ca-gear]');

      const buildTimeline = (scrubConfig?: gsap.plugins.ScrollTriggerStaticVars) => {
        const tl = gsap.timeline(
          scrubConfig ? { scrollTrigger: scrubConfig } : undefined
        );

        tl.fromTo(
          rail,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 1, ease: 'none' },
          0
        )
          .fromTo(pkt, { x: 0 }, { x: 648, duration: 1, ease: 'none' }, 0)
          .fromTo(
            stages,
            { y: 16, opacity: 0.3 },
            { y: 0, opacity: 1, stagger: 0.2, duration: 0.35, ease: 'power2.out' },
            0.06
          )
          .to(
            gear,
            {
              rotation: 360,
              duration: 1,
              ease: 'none',
              transformOrigin: 'center center',
            },
            0
          );

        return tl;
      };

      if (presentationMode) {
        if (isActive) buildTimeline();
      } else {
        buildTimeline({
          trigger: svg,
          start: 'top 80%',
          end: 'center 38%',
          scrub: 0.75,
        });
      }
    }, svgRef);

    return () => ctx.revert();
  }, [isActive, presentationMode]);

  return (
    <SceneFrame
      scene={CUSTOM_AUTO_SCENE}
      headline="Custom automations built around your workflow."
      sampleNote="Tailored to your business"
      showTechnical={showTechnical}
      presentationMode={presentationMode}
    >
      <div className="rounded-2xl border border-[#DFD7C8] bg-white p-3 sm:p-5">
        <svg
          ref={svgRef}
          viewBox="0 0 880 370"
          fill="none"
          role="img"
          aria-label="Scroll-animated diagram showing Nhurdel studying your daily business workflow, mapping bottlenecks, engineering custom automation rules, and launching within 4 weeks"
          className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
        >
          <path d="M0 92 H880 M0 185 H880 M0 278 H880" stroke="#EFEAE0" strokeWidth="1" />
          <path d="M220 0 V370 M440 0 V370 M660 0 V370" stroke="#EFEAE0" strokeWidth="1" />

          {/* Top Workflow Rail */}
          <line x1="116" y1="126" x2="764" y2="126" stroke="#DFD7C8" strokeWidth="4" strokeLinecap="round" />
          <line
            data-ca-rail
            x1="116"
            y1="126"
            x2="764"
            y2="126"
            stroke="#1B5E3C"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* 4 Tailored Engineering Stages */}
          {[
            {
              x: 24,
              step: '01 · UNDERSTAND',
              title: 'Study Your Ops',
              line1: 'Shadow real daily steps',
              line2: 'ERP, Excel, calls & PDFs',
              fill: '#FFFFFF',
              stroke: '#C5BBA8',
              accent: '#1B5E3C',
            },
            {
              x: 236,
              step: '02 · DESIGN',
              title: 'Map Your Rules',
              line1: 'Pinpoint manual delays',
              line2: 'Define exact triggers',
              fill: '#FEF3C7',
              stroke: '#D97706',
              accent: '#B45309',
            },
            {
              x: 448,
              step: '03 · BUILD',
              title: 'Custom Engine',
              line1: 'Tailored scripts & APIs',
              line2: 'Zero forced ERP swap',
              fill: '#141D18',
              stroke: '#141D18',
              accent: '#FDE68A',
              dark: true,
            },
            {
              x: 660,
              step: '04 · DELIVER',
              title: 'Live in 4 Weeks',
              line1: 'Team trained & signed off',
              line2: 'Runs automatically daily',
              fill: '#E8F1EC',
              stroke: '#1B5E3C',
              accent: '#14492E',
            },
          ].map((item) => (
            <g key={item.step} data-ca-stage transform={`translate(${item.x}, 48)`}>
              <rect
                width="196"
                height="156"
                rx="13"
                fill={item.fill}
                stroke={item.stroke}
                strokeWidth="1.6"
              />
              <text
                x="16"
                y="28"
                fill={item.accent}
                fontSize="10"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {item.step}
              </text>
              <text
                x="16"
                y="56"
                fill={item.dark ? '#FFFFFF' : '#141D18'}
                fontSize="15.5"
                fontWeight="700"
              >
                {item.title}
              </text>
              <text
                x="16"
                y="86"
                fill={item.dark ? '#C7D6CE' : '#435149'}
                fontSize="11"
              >
                {item.line1}
              </text>
              <text
                x="16"
                y="108"
                fill={item.dark ? '#8FB39F' : '#6B766F'}
                fontSize="10.5"
              >
                {item.line2}
              </text>

              {item.dark && (
                <g transform="translate(158, 124)">
                  <g data-ca-gear>
                    <circle cx="0" cy="0" r="16" stroke="#D97706" strokeWidth="2.2" strokeDasharray="5 4" />
                    <circle cx="0" cy="0" r="7" fill="#1B5E3C" stroke="#E8F1EC" strokeWidth="1.4" />
                  </g>
                </g>
              )}
            </g>
          ))}

          {/* Glowing Traveling Packet */}
          <g data-ca-pkt className="packet-glow">
            <circle cx="116" cy="126" r="11" fill="#C25934" fillOpacity="0.28" />
            <circle cx="116" cy="126" r="5" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.6" />
          </g>

          {/* Bottom Strip: Examples of Custom Automations Built on Request */}
          <g transform="translate(24, 230)">
            <rect width="832" height="114" rx="12" fill="#141D18" />
            <text
              x="20"
              y="28"
              fill="#FDE68A"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
            >
              CUSTOM WORKFLOWS ENGINEERED TO YOUR BUSINESS NEEDS (SAMPLE EXAMPLES)
            </text>

            {[
              { x: 20, label: 'Auto PO / Quotation PDFs', sub: 'Sheet → Branded PDF → Mail' },
              { x: 224, label: 'Multi-Step Approvals', sub: 'WhatsApp Approve → ERP Log' },
              { x: 428, label: 'Billing & GST Recon', sub: 'Auto-match invoices & ledger' },
              { x: 632, label: 'Vendor & Client Sync', sub: 'Live status portals & alerts' },
            ].map((ex) => (
              <g key={ex.label} transform={`translate(${ex.x}, 44)`}>
                <rect width="184" height="54" rx="8" fill="#1F2C25" stroke="#31453B" />
                <text x="12" y="23" fill="#FFFFFF" fontSize="11" fontWeight="700">
                  {ex.label}
                </text>
                <text x="12" y="41" fill="#B8D4C5" fontSize="9.5">
                  {ex.sub}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </div>
    </SceneFrame>
  );
}
