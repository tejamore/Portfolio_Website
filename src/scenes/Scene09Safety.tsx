import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { PROPOSAL_SCENES } from '../data/proposalScenes';
import { SceneFrame } from '../components/SceneFrame';

interface SceneProps {
  showTechnical: boolean;
  presentationMode: boolean;
  isActive?: boolean;
}

export function Scene09Safety({
  showTechnical,
  presentationMode,
  isActive = true,
}: SceneProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const cards = svg.querySelectorAll('[data-safe-card]');
      const vpnPacket = svg.querySelector('[data-safe="vpn-packet"]');
      const backupRing = svg.querySelector('[data-safe="backup-ring"]');
      const restoreSeal = svg.querySelector('[data-safe="restore-seal"]');

      const buildTimeline = (scrubConfig?: gsap.plugins.ScrollTriggerStaticVars) => {
        const tl = gsap.timeline(
          scrubConfig ? { scrollTrigger: scrubConfig } : undefined
        );

        tl.fromTo(
          cards,
          { y: 22, opacity: 0.15 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.12, ease: 'power2.out' },
          0
        )
          .fromTo(
            vpnPacket,
            { x: 0 },
            { x: 112, duration: 1.1, ease: 'none' },
            0.15
          )
          .fromTo(
            backupRing,
            { rotation: 0, transformOrigin: 'center center' },
            { rotation: 240, duration: 1.1, ease: 'none' },
            0.2
          )
          .fromTo(
            restoreSeal,
            { scale: 0.5, opacity: 0, transformOrigin: 'center center' },
            { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.6)' },
            0.75
          );

        return tl;
      };

      if (presentationMode) {
        if (isActive) buildTimeline();
      } else {
        buildTimeline({
          trigger: svg,
          start: 'top 80%',
          end: 'center 35%',
          scrub: 0.75,
        });
      }
    }, svgRef);

    return () => ctx.revert();
  }, [isActive, presentationMode]);

  return (
    <SceneFrame
      scene={PROPOSAL_SCENES[10]}
      headline="Safety & backups."
      showTechnical={showTechnical}
      presentationMode={presentationMode}
    >
      <div className="rounded-2xl border border-[#DFD7C8] bg-white p-3 sm:p-5">
        <svg
          ref={svgRef}
          viewBox="0 0 640 390"
          fill="none"
          role="img"
          aria-label="Scroll-animated security diagram showing role-based logins, encrypted VPN tunnel, nightly backup rotation, and verified monthly restore check"
          className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
        >
          {/* Role-Based Login */}
          <g data-safe-card transform="translate(24, 24)">
            <rect width="284" height="160" rx="12" fill="#FFFFFF" stroke="#DFD7C8" strokeWidth="1.4" />
            <text x="20" y="30" fill="#1B5E3C" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              01 · ROLE LOGINS
            </text>
            <g transform="translate(20, 48)">
              <rect x="0" y="0" width="244" height="24" rx="5" fill="#E8F1EC" />
              <text x="12" y="16" fill="#14492E" fontSize="11" fontWeight="600">
                Director · All views
              </text>
              <rect x="0" y="34" width="188" height="24" rx="5" fill="#FAF8F3" stroke="#DFD7C8" />
              <text x="12" y="50" fill="#3D4A43" fontSize="11">
                Sales · Plots &amp; leads
              </text>
              <rect x="0" y="68" width="164" height="24" rx="5" fill="#FAF8F3" stroke="#DFD7C8" />
              <text x="12" y="84" fill="#3D4A43" fontSize="11">
                Accounts · Dues
              </text>
            </g>
          </g>

          {/* Office VPN */}
          <g data-safe-card transform="translate(332, 24)">
            <rect width="284" height="160" rx="12" fill="#FFFFFF" stroke="#DFD7C8" strokeWidth="1.4" />
            <text x="20" y="30" fill="#1B5E3C" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              02 · OFFICE VPN
            </text>
            <g transform="translate(24, 78)">
              <rect x="0" y="8" width="54" height="38" rx="6" fill="#EFEAE0" stroke="#C5BBA8" />
              <text x="27" y="31" textAnchor="middle" fill="#18221D" fontSize="10.5" fontWeight="600">
                Phone
              </text>
              <rect x="54" y="17" width="128" height="20" rx="10" fill="#E8F1EC" stroke="#1B5E3C" strokeWidth="1.5" />
              <g data-safe="vpn-packet" className="packet-glow">
                <circle cx="62" cy="27" r="5.2" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.6" />
              </g>
              <rect x="182" y="8" width="54" height="38" rx="6" fill="#1B5E3C" />
              <text x="209" y="31" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">
                Office
              </text>
            </g>
          </g>

          {/* Nightly Backup */}
          <g data-safe-card transform="translate(24, 206)">
            <rect width="284" height="160" rx="12" fill="#FFFFFF" stroke="#DFD7C8" strokeWidth="1.4" />
            <text x="20" y="30" fill="#1B5E3C" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              03 · NIGHTLY BACKUP
            </text>
            <g transform="translate(58, 102)">
              <circle data-safe="backup-ring" cx="0" cy="0" r="26" stroke="#1B5E3C" strokeWidth="2.2" strokeDasharray="10 6" />
              <circle cx="0" cy="0" r="12" fill="#E8F1EC" />
              <circle cx="0" cy="0" r="4" fill="#1B5E3C" />
            </g>
            <text x="104" y="98" fill="#18221D" fontSize="13" fontWeight="700">
              02:00 AM daily
            </text>
            <text x="104" y="118" fill="#526058" fontSize="11.5">
              Encrypted snapshot
            </text>
          </g>

          {/* Monthly Restore Test */}
          <g data-safe-card transform="translate(332, 206)">
            <rect width="284" height="160" rx="12" fill="#FFFFFF" stroke="#1B5E3C" strokeWidth="1.6" />
            <text x="20" y="30" fill="#C25934" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              04 · MONTHLY RESTORE TEST
            </text>
            <g transform="translate(24, 68)">
              <rect width="236" height="62" rx="10" fill="#E8F1EC" />
              <g data-safe="restore-seal">
                <circle cx="32" cy="31" r="15" fill="#1B5E3C" />
                <path d="M26 31 L30.2 35.2 L38.5 26.8" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </g>
              <text x="60" y="28" fill="#14492E" fontSize="12.5" fontWeight="700">
                Verified every month
              </text>
              <text x="60" y="45" fill="#2E3B34" fontSize="11">
                Recovery tested &amp; signed
              </text>
            </g>
          </g>
        </svg>
      </div>
    </SceneFrame>
  );
}
