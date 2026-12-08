import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { PROPOSAL_SCENES } from '../data/proposalScenes';
import { SceneFrame } from '../components/SceneFrame';

interface SceneProps {
  showTechnical: boolean;
  presentationMode: boolean;
  isActive?: boolean;
}

export function Scene01Opening({
  showTechnical,
  presentationMode,
  isActive = true,
}: SceneProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const scanBeam = svg.querySelector('[data-wf="scan-beam"]');
      const scrapePacket1 = svg.querySelector('[data-wf="scrape-pkt-1"]');
      const scrapePacket2 = svg.querySelector('[data-wf="scrape-pkt-2"]');
      const scraperGear = svg.querySelector('[data-wf="scraper-gear"]');
      const dbPacket = svg.querySelector('[data-wf="db-pkt"]');
      const dashPacket = svg.querySelector('[data-wf="dash-pkt"]');
      const alertPacket = svg.querySelector('[data-wf="alert-pkt"]');
      const dashBars = svg.querySelectorAll('[data-wf="dash-bar"]');
      const dashPlots = svg.querySelectorAll('[data-wf="dash-plot"]');
      const alertCard = svg.querySelector('[data-wf="alert-card"]');
      const alertPulse = svg.querySelector('[data-wf="alert-pulse"]');
      const stageGlows = svg.querySelectorAll('[data-wf="stage-ring"]');

      // Continuous calm cinematic opening workflow:
      // 1. Local ERP Scrape -> 2. Clean DB -> 3. Live Dashboard Build + 4. Instant Alert
      const master = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.9,
      });

      master
        // Reset dynamic outputs for clean replay wave
        .set([scrapePacket1, scrapePacket2, dbPacket, dashPacket, alertPacket], {
          opacity: 0,
          x: 0,
          y: 0,
        })
        .set(dashBars, { scaleY: 0.25, transformOrigin: 'bottom center' })
        .set(dashPlots, { opacity: 0.35 })
        .set(alertCard, { y: -14, opacity: 0.15 })
        .set(alertPulse, { scale: 0.6, opacity: 0, transformOrigin: 'center center' })
        .set(stageGlows, { opacity: 0.18 })

        // STEP 1: Laser scan scrapes local ERP server rows
        .to(stageGlows[0], { opacity: 1, duration: 0.3 }, 0)
        .fromTo(
          scanBeam,
          { y: 0, opacity: 0.85 },
          { y: 112, duration: 1.0, ease: 'sine.inOut' },
          0
        )
        .to(scanBeam, { y: 0, duration: 0.55, ease: 'sine.inOut' }, 1.0)

        // Glowing scraped packets stream from Local Server -> Auto Scraper
        .fromTo(
          scrapePacket1,
          { x: 0, opacity: 0 },
          { x: 96, opacity: 1, duration: 0.75, ease: 'power1.inOut' },
          0.45
        )
        .to(scrapePacket1, { opacity: 0, duration: 0.15 }, 1.15)
        .fromTo(
          scrapePacket2,
          { x: 0, opacity: 0 },
          { x: 96, opacity: 1, duration: 0.75, ease: 'power1.inOut' },
          0.75
        )
        .to(scrapePacket2, { opacity: 0, duration: 0.15 }, 1.45)

        // STEP 2: Auto-Scraper cleans & structures into Local Reporting DB
        .to(stageGlows[1], { opacity: 1, duration: 0.3 }, 0.95)
        .to(
          scraperGear,
          {
            rotation: 360,
            duration: 1.2,
            ease: 'power1.inOut',
            transformOrigin: 'center center',
          },
          0.95
        )
        .fromTo(
          dbPacket,
          { x: 0, opacity: 0 },
          { x: 102, opacity: 1, duration: 0.7, ease: 'power1.inOut' },
          1.45
        )
        .to(dbPacket, { opacity: 0, duration: 0.15 }, 2.12)

        // STEP 3 (Top Branch): Prepared data builds Live Dashboard charts & plots
        .to(stageGlows[2], { opacity: 1, duration: 0.3 }, 2.0)
        .fromTo(
          dashPacket,
          { x: 0, y: 0, opacity: 0 },
          { x: 92, y: -56, opacity: 1, duration: 0.7, ease: 'power2.out' },
          2.05
        )
        .to(dashPacket, { opacity: 0, duration: 0.15 }, 2.72)
        .to(
          dashBars,
          {
            scaleY: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
          },
          2.45
        )
        .to(
          dashPlots,
          {
            opacity: 1,
            duration: 0.45,
            stagger: 0.06,
            ease: 'power2.out',
          },
          2.6
        )

        // STEP 4 (Bottom Branch): Rule engine fires Automated Alert onto phone
        .to(stageGlows[3], { opacity: 1, duration: 0.3 }, 2.25)
        .fromTo(
          alertPacket,
          { x: 0, y: 0, opacity: 0 },
          { x: 92, y: 66, opacity: 1, duration: 0.7, ease: 'power2.out' },
          2.25
        )
        .to(alertPacket, { opacity: 0, duration: 0.15 }, 2.92)
        .to(
          alertCard,
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'back.out(1.4)',
          },
          2.75
        )
        .to(
          alertPulse,
          {
            scale: 1.65,
            opacity: 0.35,
            duration: 0.55,
            ease: 'power2.out',
          },
          2.9
        )
        .to(alertPulse, { opacity: 0, duration: 0.45 }, 3.45);

      // Subtle scroll zoom polish when leaving Scene 01
      if (!presentationMode) {
        gsap.to(svg, {
          scale: 0.97,
          ease: 'none',
          scrollTrigger: {
            trigger: svg,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }
    }, svgRef);

    return () => ctx.revert();
  }, [isActive, presentationMode]);

  return (
    <SceneFrame
      scene={PROPOSAL_SCENES[0]}
      headline="Server scrape to live dashboards & alerts."
      sampleNote="Sample data"
      showTechnical={showTechnical}
      presentationMode={presentationMode}
    >
      <div className="rounded-2xl border border-[#DFD7C8] bg-white p-3 sm:p-5">
        <svg
          ref={svgRef}
          viewBox="0 0 880 430"
          fill="none"
          role="img"
          aria-label="Automated workflow animation: local server ERP data scraping through a cleaning engine into live dashboards and instant phone alerts"
          className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3] will-change-transform"
        >
          {/* Subtle architectural blueprint lines */}
          <path d="M0 108 H880 M0 216 H880 M0 324 H880" stroke="#EFEAE0" strokeWidth="1" />
          <path d="M220 0 V430 M440 0 V430 M660 0 V430" stroke="#EFEAE0" strokeWidth="1" />

          {/* Office Network Boundary Frame around Local Server & Scraper */}
          <rect
            x="20"
            y="24"
            width="528"
            height="382"
            rx="16"
            fill="#FFFFFF"
            fillOpacity="0.55"
            stroke="#1B5E3C"
            strokeOpacity="0.28"
            strokeWidth="1.5"
            strokeDasharray="6 5"
          />
          <text
            x="40"
            y="48"
            fill="#14492E"
            fontSize="11"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
          >
            LOCAL OFFICE SERVER PIPELINE
          </text>

          {/* STAGE 1: LOCAL ERP SERVER + LASER SCRAPE BEAM */}
          <g transform="translate(42, 108)">
            <rect
              data-wf="stage-ring"
              x="-4"
              y="-4"
              width="168"
              height="218"
              rx="15"
              stroke="#C25934"
              strokeWidth="2"
              opacity="0.2"
            />
            <rect width="160" height="210" rx="12" fill="#EFEAE0" stroke="#C5BBA8" strokeWidth="1.5" />
            <rect x="0" y="0" width="160" height="36" rx="12" fill="#E3DBCC" />
            <text x="16" y="23" fill="#18221D" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              01 · LOCAL ERP
            </text>

            {/* Server rack rows being scraped */}
            <g transform="translate(16, 52)">
              <rect x="0" y="0" width="128" height="22" rx="4" fill="#FFFFFF" stroke="#D5CCB9" />
              <text x="10" y="15" fill="#3D4A43" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                Plot Ledgers
              </text>

              <rect x="0" y="32" width="128" height="22" rx="4" fill="#FFFFFF" stroke="#D5CCB9" />
              <text x="10" y="47" fill="#3D4A43" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                Payment Vouchers
              </text>

              <rect x="0" y="64" width="128" height="22" rx="4" fill="#FFFFFF" stroke="#D5CCB9" />
              <text x="10" y="79" fill="#3D4A43" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                Site Milestones
              </text>

              <rect x="0" y="96" width="128" height="22" rx="4" fill="#FFFFFF" stroke="#D5CCB9" />
              <text x="10" y="111" fill="#3D4A43" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                Rent &amp; Consents
              </text>

              {/* Animated Read-Only Laser Scan Beam */}
              <g data-wf="scan-beam">
                <rect x="-4" y="-2" width="136" height="8" rx="4" fill="#C25934" fillOpacity="0.32" />
                <line x1="-4" y1="2" x2="132" y2="2" stroke="#C25934" strokeWidth="2" />
              </g>
            </g>
          </g>

          {/* CONDUIT 1 -> 2 */}
          <line x1="202" y1="213" x2="294" y2="213" stroke="#1B5E3C" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M286 207 L294 213 L286 219" stroke="#1B5E3C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="248" y="198" textAnchor="middle" fill="#526058" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            Scrape
          </text>
          <g data-wf="scrape-pkt-1" className="packet-glow">
            <circle cx="204" cy="213" r="10" fill="#C25934" fillOpacity="0.25" />
            <circle cx="204" cy="213" r="5" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.6" />
          </g>
          <g data-wf="scrape-pkt-2" className="packet-glow">
            <circle cx="204" cy="213" r="8" fill="#1B5E3C" fillOpacity="0.25" />
            <circle cx="204" cy="213" r="4.2" fill="#1B5E3C" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>

          {/* STAGE 2: AUTO SCRAPER + CLEAN REPORTING DB */}
          <g transform="translate(298, 120)">
            <rect
              data-wf="stage-ring"
              x="-4"
              y="-4"
              width="234"
              height="194"
              rx="15"
              stroke="#1B5E3C"
              strokeWidth="2"
              opacity="0.2"
            />
            <rect width="226" height="186" rx="12" fill="#18221D" />
            <text x="16" y="26" fill="#B8D4C5" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              02 · SCRAPE &amp; PREPARE
            </text>

            {/* Spinning Scraper Engine */}
            <g transform="translate(56, 98)">
              <g data-wf="scraper-gear">
                <circle cx="0" cy="0" r="26" stroke="#C25934" strokeWidth="2.5" strokeDasharray="8 5" />
                <circle cx="0" cy="0" r="14" fill="#1B5E3C" stroke="#E8F1EC" strokeWidth="1.6" />
                <circle cx="0" cy="0" r="4" fill="#FFF7ED" />
              </g>
              <text x="0" y="48" textAnchor="middle" fill="#E8F1EC" fontSize="10.5" fontWeight="600">
                Auto-Sync
              </text>
            </g>

            {/* Internal connector */}
            <line x1="88" y1="98" x2="128" y2="98" stroke="#E8F1EC" strokeOpacity="0.4" strokeWidth="1.8" strokeDasharray="3 3" />
            <g data-wf="db-pkt" className="packet-glow">
              <circle cx="88" cy="98" r="5" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.5" />
            </g>

            {/* Clean Reporting DB Cylinder */}
            <g transform="translate(132, 62)">
              <ellipse cx="38" cy="14" rx="34" ry="10" fill="#1B5E3C" stroke="#E8F1EC" strokeWidth="1.5" />
              <path
                d="M4 14 V58 C4 64 19 69 38 69 C57 69 72 64 72 58 V14"
                fill="#14492E"
                stroke="#E8F1EC"
                strokeWidth="1.5"
              />
              <path d="M4 36 C4 42 19 47 38 47 C57 47 72 42 72 36" stroke="#E8F1EC" strokeOpacity="0.45" strokeWidth="1.2" />
              <text x="38" y="88" textAnchor="middle" fill="#E8F1EC" fontSize="10.5" fontWeight="600">
                Clean DB
              </text>
            </g>
          </g>

          {/* BRANCHING CONDUITS: Clean DB -> Live Dashboard (Top) & Instant Alerts (Bottom) */}
          <path d="M524 195 C 562 195, 576 138, 614 138" stroke="#1B5E3C" strokeWidth="2.2" strokeDasharray="5 4" />
          <path d="M606 132 L614 138 L606 144" stroke="#1B5E3C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          <path d="M524 235 C 562 235, 576 300, 614 300" stroke="#C25934" strokeWidth="2.2" strokeDasharray="5 4" />
          <path d="M606 294 L614 300 L606 306" stroke="#C25934" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          {/* Moving Branch Packets */}
          <g data-wf="dash-pkt" className="packet-glow">
            <circle cx="524" cy="195" r="9" fill="#1B5E3C" fillOpacity="0.24" />
            <circle cx="524" cy="195" r="5" fill="#1B5E3C" stroke="#FFFFFF" strokeWidth="1.6" />
          </g>
          <g data-wf="alert-pkt" className="packet-glow">
            <circle cx="524" cy="235" r="10" fill="#C25934" fillOpacity="0.28" />
            <circle cx="524" cy="235" r="5.2" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.6" />
          </g>

          {/* STAGE 3 (TOP RIGHT): LIVE DASHBOARD PREPARATION */}
          <g transform="translate(618, 34)">
            <rect
              data-wf="stage-ring"
              x="-4"
              y="-4"
              width="244"
              height="194"
              rx="15"
              stroke="#1B5E3C"
              strokeWidth="2"
              opacity="0.2"
            />
            <rect width="236" height="186" rx="12" fill="#FFFFFF" stroke="#1B5E3C" strokeWidth="1.6" />
            <rect width="236" height="34" rx="12" fill="#E8F1EC" />
            <text x="14" y="21" fill="#14492E" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              03 · LIVE DASHBOARD
            </text>

            {/* Animated Rising Chart Bars */}
            <g transform="translate(18, 52)">
              <rect x="0" y="0" width="94" height="72" rx="6" fill="#FAF8F3" stroke="#EFEAE0" />
              <rect data-wf="dash-bar" x="12" y="34" width="14" height="30" rx="3" fill="#1B5E3C" />
              <rect data-wf="dash-bar" x="32" y="20" width="14" height="44" rx="3" fill="#2F7A53" />
              <rect data-wf="dash-bar" x="52" y="12" width="14" height="52" rx="3" fill="#1B5E3C" />
              <rect data-wf="dash-bar" x="72" y="26" width="14" height="38" rx="3" fill="#C25934" />
            </g>

            {/* Animated Mini Plot Status Grid */}
            <g transform="translate(124, 52)">
              <rect x="0" y="0" width="94" height="72" rx="6" fill="#FAF8F3" stroke="#EFEAE0" />
              <rect data-wf="dash-plot" x="10" y="10" width="22" height="22" rx="4" fill="#1B5E3C" />
              <rect data-wf="dash-plot" x="37" y="10" width="22" height="22" rx="4" fill="#E8B85C" />
              <rect data-wf="dash-plot" x="64" y="10" width="22" height="22" rx="4" fill="#C25934" />
              <rect data-wf="dash-plot" x="10" y="38" width="22" height="22" rx="4" fill="#CBD5CE" />
              <rect data-wf="dash-plot" x="37" y="38" width="22" height="22" rx="4" fill="#1B5E3C" />
              <rect data-wf="dash-plot" x="64" y="38" width="22" height="22" rx="4" fill="#1B5E3C" />
            </g>

            {/* KPI Footer */}
            <text x="18" y="152" fill="#14492E" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              42 Free
            </text>
            <text x="102" y="152" fill="#C25934" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              06 Due
            </text>
            <text x="18" y="170" fill="#6B766F" fontSize="10">
              Sample data · Auto-refreshed
            </text>
          </g>

          {/* STAGE 4 (BOTTOM RIGHT): AUTOMATED ALERTING */}
          <g transform="translate(618, 240)">
            <rect
              data-wf="stage-ring"
              x="-4"
              y="-4"
              width="244"
              height="164"
              rx="15"
              stroke="#C25934"
              strokeWidth="2"
              opacity="0.2"
            />
            <rect width="236" height="156" rx="12" fill="#FFFFFF" stroke="#C25934" strokeWidth="1.6" />
            <rect width="236" height="34" rx="12" fill="#F9ECE6" />
            <text x="14" y="21" fill="#A54725" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              04 · AUTO ALERTING
            </text>

            {/* Phone Alert Notification Card */}
            <g data-wf="alert-card" transform="translate(16, 48)">
              <rect width="204" height="88" rx="10" fill="#18221D" />
              <circle data-wf="alert-pulse" cx="28" cy="30" r="12" fill="#C25934" />
              <circle cx="28" cy="30" r="6" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.5" />
              <text x="46" y="27" fill="#FDE68A" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                WHATSAPP / EMAIL
              </text>
              <text x="46" y="45" fill="#FFFFFF" fontSize="12.5" fontWeight="700">
                Plot C-04 Overdue
              </text>
              <text x="46" y="64" fill="#B8D4C5" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
                ₹8.2 L · Sent to Accounts
              </text>
            </g>
          </g>
        </svg>
      </div>
    </SceneFrame>
  );
}
