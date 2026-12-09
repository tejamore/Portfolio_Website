import { useEffect, useRef } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { PROPOSAL_SCENES } from '../data/proposalScenes';
import { SceneFrame } from '../components/SceneFrame';
import { AUTOMATION_OPTIONS } from '../components/CuteWhatsAppBot';
import { useDiscoveryChat } from '../lib/discoveryChatContext';

interface SceneProps {
  showTechnical: boolean;
  presentationMode: boolean;
  isActive?: boolean;
  defaultOffering?: string;
}

export function Scene11NextStep({
  showTechnical,
  presentationMode,
  isActive = true,
  defaultOffering,
}: SceneProps) {
  const bannerRef = useRef<SVGSVGElement>(null);
  const { openDiscoveryChat } = useDiscoveryChat();

  useEffect(() => {
    const svg = bannerRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const packet = svg.querySelector('[data-final-packet]');
      const line = svg.querySelector('[data-final-line]');

      const buildTimeline = (scrubConfig?: gsap.plugins.ScrollTriggerStaticVars) => {
        const tl = gsap.timeline(
          scrubConfig ? { scrollTrigger: scrubConfig } : undefined
        );

        tl.fromTo(
          line,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 1, ease: 'none' },
          0
        ).fromTo(
          packet,
          { x: 0 },
          { x: 476, duration: 1, ease: 'none' },
          0
        );

        return tl;
      };

      if (presentationMode) {
        if (isActive) buildTimeline();
      } else {
        buildTimeline({
          trigger: svg,
          start: 'top 85%',
          end: 'center 52%',
          scrub: 0.7,
        });
      }
    }, bannerRef);

    return () => ctx.revert();
  }, [isActive, presentationMode]);

  return (
    <SceneFrame
      scene={PROPOSAL_SCENES[12]}
      headline="Book a 1-hour discovery."
      showTechnical={showTechnical}
      presentationMode={presentationMode}
      compact
    >
      <div className="rounded-2xl border border-[#DFD7C8] bg-white p-4 sm:p-6">
        {/* Animated Pipeline Progress Strip */}
        <svg
          ref={bannerRef}
          viewBox="0 0 560 60"
          fill="none"
          aria-hidden="true"
          className="mb-5 h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
        >
          <line x1="42" y1="26" x2="518" y2="26" stroke="#DFD7C8" strokeWidth="2.5" />
          <line
            data-final-line
            x1="42"
            y1="26"
            x2="518"
            y2="26"
            stroke="#1B5E3C"
            strokeWidth="2.5"
          />
          {[
            { x: 42, label: 'ERP / Excel' },
            { x: 138, label: 'Sync' },
            { x: 234, label: 'Server' },
            { x: 330, label: 'Views' },
            { x: 426, label: 'Mail & Bot' },
            { x: 518, label: 'Action' },
          ].map((node, idx) => (
            <g key={node.label}>
              <circle
                cx={node.x}
                cy="26"
                r={idx === 5 ? 6 : 4.2}
                fill={idx === 5 ? '#1B5E3C' : '#FFFFFF'}
                stroke="#1B5E3C"
                strokeWidth="1.8"
              />
              <text
                x={node.x}
                y="49"
                textAnchor="middle"
                fill={idx === 5 ? '#14492E' : '#526058'}
                fontSize="9.5"
                fontWeight={idx === 5 ? '700' : '500'}
                fontFamily="IBM Plex Mono, monospace"
              >
                {node.label}
              </text>
            </g>
          ))}

          <g data-final-packet className="packet-glow">
            <circle cx="42" cy="26" r="10" fill="#C25934" fillOpacity="0.24" />
            <circle cx="42" cy="26" r="5" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.6" />
          </g>
        </svg>

        {/* Direct Topic Launchers + Primary Book Discovery CTA */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {AUTOMATION_OPTIONS.map((item) => {
              const isDefault = defaultOffering === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => openDiscoveryChat(item.value)}
                  className={`min-h-10 rounded-xl border px-3 py-2 text-xs font-medium whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#1B5E3C] ${
                    isDefault
                      ? 'border-[#1B5E3C] bg-[#18221D] text-white hover:bg-[#1B5E3C]'
                      : 'border-[#DFD7C8] bg-[#FAF8F3] text-[#3D4A43] hover:border-[#1B5E3C] hover:bg-[#18221D] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => openDiscoveryChat(defaultOffering)}
            className="btn-creative inline-flex min-h-11 w-full sm:w-auto shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1B5E3C] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shadow-sm hover:bg-[#14492E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E3C]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Book Discovery</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </SceneFrame>
  );
}
