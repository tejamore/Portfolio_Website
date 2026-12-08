import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { WEB_CLOUD_SCENE } from '../data/proposalScenes';
import { SceneFrame } from '../components/SceneFrame';

interface SceneProps {
  showTechnical: boolean;
  presentationMode: boolean;
  isActive?: boolean;
}

export function SceneWebCloud({
  showTechnical,
  presentationMode,
  isActive = true,
}: SceneProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const bizCards = svg.querySelectorAll('[data-wc-biz]');
      const buildGear = svg.querySelector('[data-wc-gear]');
      const buildLine = svg.querySelector('[data-wc-line-1]');
      const deployLine = svg.querySelector('[data-wc-line-2]');
      const pkt1 = svg.querySelector('[data-wc-pkt-1]');
      const pkt2 = svg.querySelector('[data-wc-pkt-2]');
      const cloudPillars = svg.querySelectorAll('[data-wc-pillar]');
      const liveDevices = svg.querySelector('[data-wc-devices]');

      const buildTimeline = (scrubConfig?: gsap.plugins.ScrollTriggerStaticVars) => {
        const tl = gsap.timeline(
          scrubConfig ? { scrollTrigger: scrubConfig } : undefined
        );

        tl.fromTo(
          bizCards,
          { x: -16, opacity: 0.35 },
          { x: 0, opacity: 1, stagger: 0.08, duration: 0.35, ease: 'power2.out' },
          0
        )
          .fromTo(
            buildLine,
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, duration: 0.35, ease: 'none' },
            0.12
          )
          .fromTo(
            pkt1,
            { x: 0, opacity: 0.2 },
            { x: 76, opacity: 1, duration: 0.35, ease: 'none' },
            0.12
          )
          .to(
            buildGear,
            {
              rotation: 360,
              duration: 0.65,
              ease: 'none',
              transformOrigin: 'center center',
            },
            0.22
          )
          .fromTo(
            cloudPillars,
            { y: 12, opacity: 0.25 },
            { y: 0, opacity: 1, stagger: 0.1, duration: 0.3, ease: 'power2.out' },
            0.38
          )
          .fromTo(
            deployLine,
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, duration: 0.35, ease: 'none' },
            0.55
          )
          .fromTo(
            pkt2,
            { x: 0, opacity: 0.2 },
            { x: 76, opacity: 1, duration: 0.35, ease: 'none' },
            0.55
          )
          .fromTo(
            liveDevices,
            { y: 16, opacity: 0.25 },
            { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' },
            0.68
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
      scene={WEB_CLOUD_SCENE}
      headline="Custom web apps on managed cloud hosting."
      sampleNote="Sample data"
      showTechnical={showTechnical}
      presentationMode={presentationMode}
    >
      <div className="rounded-2xl border border-[#DFD7C8] bg-white p-3 sm:p-5">
        <svg
          ref={svgRef}
          viewBox="0 0 880 410"
          fill="none"
          role="img"
          aria-label="Scroll-animated diagram showing all types of businesses launching custom web apps through automated cloud deployment with SSL, global CDN, auto-scaling, and live desktop and mobile views"
          className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
        >
          {/* Blueprint background lines */}
          <path d="M0 102 H880 M0 205 H880 M0 308 H880" stroke="#EFEAE0" strokeWidth="1" />
          <path d="M220 0 V410 M440 0 V410 M660 0 V410" stroke="#EFEAE0" strokeWidth="1" />

          {/* STAGE 1: ALL TYPES OF BUSINESS */}
          <g transform="translate(24, 34)">
            <rect width="196" height="342" rx="14" fill="#FFFFFF" stroke="#DFD7C8" strokeWidth="1.5" />
            <rect width="196" height="36" rx="14" fill="#EFEAE0" />
            <text x="16" y="23" fill="#18221D" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              01 · ALL BUSINESSES
            </text>

            {[
              { y: 52, title: 'Manufacturing', sub: 'Catalogs & dealer portals', color: '#D97706' },
              { y: 108, title: 'Real Estate', sub: 'Project microsites & leads', color: '#1B5E3C' },
              { y: 164, title: 'Retail & D2C', sub: 'Storefronts & order sync', color: '#C25934' },
              { y: 220, title: 'Clinics & Services', sub: 'Online booking & intake', color: '#1B5E3C' },
              { y: 276, title: 'Logistics & B2B', sub: 'Client status dashboards', color: '#B45309' },
            ].map((item) => (
              <g key={item.title} data-wc-biz transform={`translate(14, ${item.y})`}>
                <rect width="168" height="46" rx="8" fill="#FAF8F3" stroke="#E4DDD0" />
                <rect x="0" y="0" width="5" height="46" rx="2.5" fill={item.color} />
                <text x="14" y="20" fill="#18221D" fontSize="11.5" fontWeight="700">
                  {item.title}
                </text>
                <text x="14" y="36" fill="#526058" fontSize="9.5">
                  {item.sub}
                </text>
              </g>
            ))}
          </g>

          {/* CONDUIT 1 -> 2 */}
          <line x1="220" y1="205" x2="296" y2="205" stroke="#DFD7C8" strokeWidth="2.5" />
          <line
            data-wc-line-1
            x1="220"
            y1="205"
            x2="296"
            y2="205"
            stroke="#1B5E3C"
            strokeWidth="2.5"
          />
          <text x="258" y="191" textAnchor="middle" fill="#526058" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            Build
          </text>
          <g data-wc-pkt-1 className="packet-glow">
            <circle cx="220" cy="205" r="9" fill="#C25934" fillOpacity="0.24" />
            <circle cx="220" cy="205" r="4.8" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>

          {/* STAGE 2: CLOUD HOSTING ENGINE */}
          <g transform="translate(298, 42)">
            <rect width="268" height="326" rx="14" fill="#18221D" />
            <text x="18" y="28" fill="#FDE68A" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              02 · MANAGED CLOUD ENGINE
            </text>

            {/* CI/CD Gear & Cloud Core */}
            <g transform="translate(134, 92)">
              <rect x="-112" y="-44" width="224" height="88" rx="10" fill="#23312A" stroke="#364A40" />
              <g transform="translate(-62, 0)">
                <g data-wc-gear>
                  <circle cx="0" cy="0" r="24" stroke="#D97706" strokeWidth="2.5" strokeDasharray="7 5" />
                  <circle cx="0" cy="0" r="12" fill="#1B5E3C" stroke="#E8F1EC" strokeWidth="1.5" />
                  <circle cx="0" cy="0" r="3.5" fill="#FFF7ED" />
                </g>
              </g>
              <text x="-22" y="-8" fill="#FFFFFF" fontSize="12.5" fontWeight="700">
                Zero-Downtime CI/CD
              </text>
              <text x="-22" y="12" fill="#B8D4C5" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                Auto-build &amp; deploy
              </text>
              <text x="-22" y="28" fill="#FDE68A" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                Cloud Run · CDN Edge
              </text>
            </g>

            {/* 4 Cloud Hosting Pillars */}
            {[
              { x: 18, y: 154, title: 'HTTPS / SSL', sub: 'Auto-renewed cert' },
              { x: 140, y: 154, title: 'Auto-Scale', sub: 'Handles traffic spikes' },
              { x: 18, y: 230, title: 'Daily Backups', sub: '1-click rollback' },
              { x: 140, y: 230, title: 'Live Webhooks', sub: 'Leads → CRM / Sheet' },
            ].map((pillar) => (
              <g key={pillar.title} data-wc-pillar transform={`translate(${pillar.x}, ${pillar.y})`}>
                <rect width="110" height="64" rx="8" fill="#14492E" stroke="#2F7A53" />
                <text x="10" y="26" fill="#FFFFFF" fontSize="11" fontWeight="700">
                  {pillar.title}
                </text>
                <text x="10" y="45" fill="#B8D4C5" fontSize="9.5">
                  {pillar.sub}
                </text>
              </g>
            ))}

            <text x="18" y="314" fill="#8FB39F" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              Custom Domain · 99.9% Target Uptime
            </text>
          </g>

          {/* CONDUIT 2 -> 3 */}
          <line x1="566" y1="205" x2="642" y2="205" stroke="#DFD7C8" strokeWidth="2.5" />
          <line
            data-wc-line-2
            x1="566"
            y1="205"
            x2="642"
            y2="205"
            stroke="#C25934"
            strokeWidth="2.5"
          />
          <text x="604" y="191" textAnchor="middle" fill="#526058" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            Live
          </text>
          <g data-wc-pkt-2 className="packet-glow">
            <circle cx="566" cy="205" r="9" fill="#1B5E3C" fillOpacity="0.24" />
            <circle cx="566" cy="205" r="4.8" fill="#1B5E3C" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>

          {/* STAGE 3: LIVE MULTI-DEVICE WEB APP */}
          <g data-wc-devices transform="translate(644, 42)">
            <rect width="212" height="326" rx="14" fill="#FFFFFF" stroke="#1B5E3C" strokeWidth="1.6" />
            <rect width="212" height="36" rx="14" fill="#E8F1EC" />
            <text x="16" y="23" fill="#14492E" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              03 · LIVE WEB APP
            </text>

            {/* Browser / Laptop Preview */}
            <g transform="translate(16, 52)">
              <rect width="180" height="122" rx="8" fill="#FAF8F3" stroke="#C5BBA8" strokeWidth="1.4" />
              <rect width="180" height="22" rx="8" fill="#EFEAE0" />
              <circle cx="12" cy="11" r="3" fill="#C25934" />
              <circle cx="22" cy="11" r="3" fill="#D97706" />
              <circle cx="32" cy="11" r="3" fill="#1B5E3C" />
              <text x="48" y="14" fill="#526058" fontSize="8" fontFamily="IBM Plex Mono, monospace">
                https://yourbusiness.com
              </text>

              <rect x="12" y="34" width="102" height="10" rx="3" fill="#18221D" />
              <rect x="12" y="50" width="76" height="6" rx="3" fill="#8C968F" />
              <rect x="12" y="64" width="54" height="18" rx="4" fill="#1B5E3C" />
              <rect x="74" y="64" width="44" height="18" rx="4" fill="#F9ECE6" stroke="#C25934" />
              <rect x="126" y="34" width="42" height="48" rx="5" fill="#E8F1EC" stroke="#1B5E3C" />
              <rect x="12" y="92" width="156" height="20" rx="4" fill="#FFFFFF" stroke="#DFD7C8" />
            </g>

            {/* Mobile + Speed Telemetry Card */}
            <g transform="translate(16, 188)">
              <rect width="74" height="118" rx="10" fill="#18221D" />
              <rect x="7" y="12" width="60" height="92" rx="5" fill="#FAF8F3" />
              <rect x="13" y="20" width="48" height="8" rx="2" fill="#1B5E3C" />
              <rect x="13" y="34" width="48" height="24" rx="4" fill="#E8F1EC" />
              <rect x="13" y="64" width="48" height="14" rx="3" fill="#C25934" />
              <text x="37" y="96" textAnchor="middle" fill="#526058" fontSize="7.5" fontFamily="IBM Plex Mono, monospace">
                MOBILE
              </text>

              <g transform="translate(86, 0)">
                <rect width="94" height="54" rx="8" fill="#E8F1EC" stroke="#1B5E3C" />
                <text x="10" y="23" fill="#14492E" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                  &lt; 1.2s
                </text>
                <text x="10" y="40" fill="#3D4A43" fontSize="9.5">
                  Edge Load
                </text>

                <rect y="64" width="94" height="54" rx="8" fill="#FEF3C7" stroke="#D97706" />
                <text x="10" y="87" fill="#92400E" fontSize="13.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                  SSL ON
                </text>
                <text x="10" y="104" fill="#78350F" fontSize="9.5">
                  Auto-Managed
                </text>
              </g>
            </g>
          </g>
        </svg>
      </div>
    </SceneFrame>
  );
}
