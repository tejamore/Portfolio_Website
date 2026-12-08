import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { PROPOSAL_SCENES } from '../data/proposalScenes';
import { SceneFrame } from '../components/SceneFrame';

interface SceneProps {
  showTechnical: boolean;
  presentationMode: boolean;
  isActive?: boolean;
}

export function Scene08AlertStory({
  showTechnical,
  presentationMode,
  isActive = true,
}: SceneProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const forwardPacket = svg.querySelector('[data-alert="packet"]');
      const gear = svg.querySelector('[data-alert="gear"]');
      const phoneCard = svg.querySelector('[data-alert="phone-card"]');
      const phoneDone = svg.querySelector('[data-alert="phone-done"]');
      const returnPacket = svg.querySelector('[data-alert="return-packet"]');
      const overdueLayer = svg.querySelector('[data-alert="overdue-state"]');
      const resolvedLayer = svg.querySelector('[data-alert="resolved-state"]');

      const buildTimeline = (scrubConfig?: gsap.plugins.ScrollTriggerStaticVars) => {
        const tl = gsap.timeline(
          scrubConfig ? { scrollTrigger: scrubConfig } : undefined
        );

        // Beat 1: Overdue visible -> packet glides into Rule Engine
        tl.fromTo(
          forwardPacket,
          { x: 0, opacity: 1 },
          { x: 146, opacity: 1, duration: 0.7, ease: 'none' },
          0
        )
          // Beat 2: Rule engine gear rotates smoothly
          .fromTo(
            gear,
            { rotation: 0, transformOrigin: 'center center' },
            { rotation: 270, duration: 0.7, ease: 'none' },
            0.55
          )
          // Beat 3: Packet reaches phone & alert slides smoothly into screen
          .to(forwardPacket, { x: 296, duration: 0.7, ease: 'none' }, 1.1)
          .to(forwardPacket, { opacity: 0, duration: 0.15 }, 1.8)
          .fromTo(
            phoneCard,
            { y: -20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out' },
            1.75
          )
          // Beat 4: Team follows up -> calm green packet returns along lower track
          .fromTo(
            phoneDone,
            { opacity: 0.25, scale: 0.94, transformOrigin: 'center center' },
            { opacity: 1, scale: 1, duration: 0.45 },
            2.25
          )
          .fromTo(
            returnPacket,
            { x: 0, opacity: 0 },
            { x: -296, opacity: 1, duration: 0.85, ease: 'none' },
            2.55
          )
          .to(returnPacket, { opacity: 0, duration: 0.15 }, 3.4)
          // Beat 5: Dashboard smoothly shifts from terracotta Overdue -> Deep Green Verified!
          .to(overdueLayer, { opacity: 0, duration: 0.45 }, 3.3)
          .fromTo(
            resolvedLayer,
            { opacity: 0, scale: 0.96, transformOrigin: 'center center' },
            { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' },
            3.35
          );

        return tl;
      };

      if (presentationMode) {
        if (isActive) buildTimeline();
      } else {
        buildTimeline({
          trigger: svg,
          start: 'top 76%',
          end: 'bottom 28%',
          scrub: 0.85,
        });
      }
    }, svgRef);

    return () => ctx.revert();
  }, [isActive, presentationMode]);

  return (
    <SceneFrame
      scene={PROPOSAL_SCENES[9]}
      headline="Automated alerts."
      sampleNote="Sample data"
      showTechnical={showTechnical}
      presentationMode={presentationMode}
    >
      <div className="rounded-2xl border border-[#DFD7C8] bg-white p-3 sm:p-5">
        <svg
          ref={svgRef}
          viewBox="0 0 640 364"
          fill="none"
          role="img"
          aria-label="Scroll-driven 5-stage alert story: overdue payment triggers rule, alerts manager phone, team follows up, and status turns green"
          className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
        >
          {/* Top Forward Automation Conduit */}
          <path d="M172 140 H468" stroke="#DFD7C8" strokeWidth="2.5" strokeDasharray="6 5" />
          {/* Bottom Return Resolution Conduit */}
          <path d="M468 268 H172" stroke="#1B5E3C" strokeOpacity="0.45" strokeWidth="2.5" strokeDasharray="6 5" />
          <text x="320" y="292" textAnchor="middle" fill="#14492E" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            Follow-up synced → Turns green
          </text>

          {/* LEFT CARD: Cross-fades from Terracotta Overdue -> Deep Green Verified */}
          <g transform="translate(24, 72)">
            {/* Overdue State */}
            <g data-alert="overdue-state">
              <rect width="148" height="196" rx="12" fill="#FFFFFF" stroke="#C25934" strokeWidth="2" />
              <rect width="148" height="38" rx="12" fill="#F9ECE6" />
              <text x="16" y="24" fill="#A54725" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                OVERDUE
              </text>
              <text x="16" y="68" fill="#18221D" fontSize="14.5" fontWeight="700">
                Plot C-04
              </text>
              <text x="16" y="88" fill="#526058" fontSize="11">
                Plinth Slab
              </text>
              <text x="16" y="118" fill="#18221D" fontSize="18" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                ₹8.2 L
              </text>
              <rect x="16" y="140" width="116" height="36" rx="8" fill="#C25934" />
              <text x="74" y="162" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
                9 days late
              </text>
            </g>

            {/* Resolved Green State (fades in smoothly at Beat 5!) */}
            <g data-alert="resolved-state" opacity="0">
              <rect width="148" height="196" rx="12" fill="#FFFFFF" stroke="#1B5E3C" strokeWidth="2.2" />
              <rect width="148" height="38" rx="12" fill="#E8F1EC" />
              <text x="16" y="24" fill="#14492E" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                RESOLVED
              </text>
              <circle cx="126" cy="19" r="10" fill="#1B5E3C" />
              <path d="M121.5 19 L124.8 22.2 L131 15.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <text x="16" y="68" fill="#18221D" fontSize="14.5" fontWeight="700">
                Plot C-04
              </text>
              <text x="16" y="88" fill="#526058" fontSize="11">
                Plinth Slab
              </text>
              <text x="16" y="118" fill="#14492E" fontSize="18" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                ₹8.2 L
              </text>
              <rect x="16" y="140" width="116" height="36" rx="8" fill="#1B5E3C" />
              <text x="74" y="162" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
                Paid · Green
              </text>
            </g>
          </g>

          {/* CENTER: Rule Engine */}
          <g transform="translate(236, 84)">
            <rect width="168" height="130" rx="12" fill="#FFFFFF" stroke="#DFD7C8" strokeWidth="1.5" />
            <text x="84" y="26" textAnchor="middle" fill="#526058" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              RULE ENGINE
            </text>
            <g data-alert="gear" transform="translate(84, 66)">
              <circle cx="0" cy="0" r="21" fill="#FAF8F3" stroke="#1B5E3C" strokeWidth="2" strokeDasharray="6 4" />
              <circle cx="0" cy="0" r="9" fill="#E8F1EC" stroke="#1B5E3C" strokeWidth="1.6" />
              <circle cx="0" cy="0" r="3.2" fill="#C25934" />
            </g>
            <text x="84" y="110" textAnchor="middle" fill="#18221D" fontSize="11" fontWeight="600">
              Overdue &gt; 5 days
            </text>
          </g>

          {/* RIGHT: Manager Phone SVG */}
          <g transform="translate(468, 56)">
            <rect width="148" height="248" rx="22" fill="#18221D" stroke="#3D4A43" strokeWidth="2" />
            <rect x="56" y="10" width="36" height="5" rx="2.5" fill="#3D4A43" />
            <rect x="10" y="24" width="128" height="210" rx="14" fill="#FAF8F3" />
            <text x="74" y="44" textAnchor="middle" fill="#526058" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              09:00 AM · ALERT
            </text>

            {/* Notification Card */}
            <g data-alert="phone-card">
              <rect x="18" y="56" width="112" height="96" rx="10" fill="#FFFFFF" stroke="#C25934" strokeWidth="1.5" />
              <text x="28" y="75" fill="#C25934" fontSize="9.5" fontWeight="700">
                NHURDEL ALERT
              </text>
              <text x="28" y="94" fill="#18221D" fontSize="11.5" fontWeight="700">
                Plot C-04 Due
              </text>
              <text x="28" y="112" fill="#526058" fontSize="10">
                ₹8.2 L · 9d late
              </text>
              <rect x="28" y="128" width="92" height="12" rx="4" fill="#F9ECE6" />
            </g>

            {/* Follow-up Logged */}
            <g data-alert="phone-done">
              <rect x="18" y="168" width="112" height="46" rx="9" fill="#1B5E3C" />
              <text x="74" y="189" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
                Follow-up done
              </text>
              <text x="74" y="204" textAnchor="middle" fill="#E8F1EC" fontSize="9">
                Receipt synced
              </text>
            </g>
          </g>

          {/* Moving Glowing Terracotta Packet */}
          <g data-alert="packet" className="packet-glow">
            <circle cx="172" cy="140" r="11" fill="#C25934" fillOpacity="0.24" />
            <circle cx="172" cy="140" r="5.5" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.6" />
          </g>

          {/* Moving Deep Green Resolution Packet */}
          <g data-alert="return-packet">
            <circle cx="468" cy="268" r="10" fill="#1B5E3C" fillOpacity="0.22" />
            <circle cx="468" cy="268" r="5.5" fill="#1B5E3C" stroke="#FFFFFF" strokeWidth="1.6" />
          </g>
        </svg>
      </div>
    </SceneFrame>
  );
}
