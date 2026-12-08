import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { PROPOSAL_SCENES } from '../data/proposalScenes';
import { SceneFrame } from '../components/SceneFrame';

interface SceneProps {
  showTechnical: boolean;
  presentationMode: boolean;
  isActive?: boolean;
}

type PlotStatus = 'available' | 'hold' | 'booked' | 'registered';

interface PlotItem {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  area: string;
  status: PlotStatus;
}

const PLOTS: PlotItem[] = [
  { id: 'A-01', x: 32, y: 34, w: 86, h: 68, area: '1,800', status: 'registered' },
  { id: 'A-02', x: 126, y: 34, w: 86, h: 68, area: '1,800', status: 'booked' },
  { id: 'A-03', x: 220, y: 34, w: 86, h: 68, area: '1,850', status: 'available' },
  { id: 'A-04', x: 334, y: 34, w: 86, h: 68, area: '2,100', status: 'hold' },
  { id: 'A-05', x: 428, y: 34, w: 86, h: 68, area: '2,100', status: 'available' },
  { id: 'A-06', x: 522, y: 34, w: 86, h: 68, area: '2,400', status: 'booked' },

  { id: 'B-01', x: 32, y: 156, w: 86, h: 68, area: '1,650', status: 'registered' },
  { id: 'B-02', x: 126, y: 156, w: 86, h: 68, area: '1,650', status: 'available' },
  { id: 'B-03', x: 220, y: 156, w: 86, h: 68, area: '1,700', status: 'booked' },
  { id: 'B-04', x: 428, y: 156, w: 86, h: 68, area: '1,950', status: 'hold' },
  { id: 'B-05', x: 522, y: 156, w: 86, h: 68, area: '2,050', status: 'available' },

  { id: 'C-01', x: 32, y: 236, w: 86, h: 68, area: '1,600', status: 'booked' },
  { id: 'C-02', x: 126, y: 236, w: 86, h: 68, area: '1,600', status: 'registered' },
  { id: 'C-03', x: 220, y: 236, w: 86, h: 68, area: '1,750', status: 'available' },
  { id: 'C-04', x: 428, y: 236, w: 86, h: 68, area: '1,900', status: 'booked' },
  { id: 'C-05', x: 522, y: 236, w: 86, h: 68, area: '2,000', status: 'registered' },
];

const STATUS_STYLE: Record<
  PlotStatus,
  { label: string; fill: string; stroke: string; text: string }
> = {
  available: { label: 'Available', fill: '#1B5E3C', stroke: '#14492E', text: '#FFFFFF' },
  hold: { label: 'Hold', fill: '#E8B85C', stroke: '#B58325', text: '#18221D' },
  booked: { label: 'Booked', fill: '#C25934', stroke: '#A54725', text: '#FFFFFF' },
  registered: { label: 'Registered', fill: '#CBD5CE', stroke: '#8D9C92', text: '#18221D' },
};

export function Scene05PlotInventory({
  showTechnical,
  presentationMode,
  isActive = true,
}: SceneProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const fills = svg.querySelectorAll('[data-plot-fill]');
      const sweep = svg.querySelector('[data-map-sweep]');

      const buildTimeline = (scrubConfig?: gsap.plugins.ScrollTriggerStaticVars) => {
        const tl = gsap.timeline(
          scrubConfig ? { scrollTrigger: scrubConfig } : undefined
        );

        tl.fromTo(
          sweep,
          { x: -40, opacity: 0.85 },
          { x: 640, opacity: 0, duration: 1.2, ease: 'none' },
          0
        ).fromTo(
          fills,
          { opacity: 0, scale: 0.9, transformOrigin: 'center center' },
          {
            opacity: 1,
            scale: 1,
            duration: 0.45,
            stagger: { amount: 0.85, from: 'start' },
            ease: 'power2.out',
          },
          0.05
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
          scrub: 0.7,
        });
      }
    }, svgRef);

    return () => ctx.revert();
  }, [isActive, presentationMode]);

  return (
    <SceneFrame
      scene={PROPOSAL_SCENES[4]}
      headline="Live plot map."
      sampleNote="Sample data"
      showTechnical={showTechnical}
      presentationMode={presentationMode}
    >
      <div className="rounded-2xl border border-[#DFD7C8] bg-white p-3 sm:p-5">
        {/* Clean inline legend — zero pill clutter */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-[#526058]">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#18221D]">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#1B5E3C]" aria-hidden="true" />
              Available (5)
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#18221D]">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#E8B85C]" aria-hidden="true" />
              Hold (2)
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#18221D]">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#C25934]" aria-hidden="true" />
              Booked (5)
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#18221D]">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#CBD5CE]" aria-hidden="true" />
              Registered (4)
            </span>
          </div>
          <span className="tabular-nums-mono text-[11px]">Sample data</span>
        </div>

        <svg
          ref={svgRef}
          viewBox="0 0 640 330"
          fill="none"
          role="img"
          aria-label="Scroll-animated site map where plots illuminate cleanly by Available, Hold, Booked, and Registered status"
          className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
        >
          {/* Internal Avenue */}
          <rect x="18" y="114" width="604" height="30" rx="4" fill="#EFEAE0" />
          <line x1="28" y1="129" x2="612" y2="129" stroke="#C5BBA8" strokeWidth="1.5" strokeDasharray="10 8" />
          <text x="320" y="133" textAnchor="middle" fill="#526058" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            12m INTERNAL AVENUE
          </text>

          {/* Central Park */}
          <rect x="318" y="156" width="98" height="148" rx="10" fill="#E8F1EC" stroke="#1B5E3C" strokeOpacity="0.35" strokeDasharray="4 4" />
          <circle cx="350" cy="204" r="14" fill="#1B5E3C" fillOpacity="0.16" />
          <circle cx="384" cy="242" r="16" fill="#1B5E3C" fillOpacity="0.16" />
          <text x="367" y="228" textAnchor="middle" fill="#14492E" fontSize="10.5" fontWeight="600">
            Park
          </text>

          {/* Plot outlines (always visible) + scroll-scrubbed colored status overlays */}
          {PLOTS.map((plot) => {
            const palette = STATUS_STYLE[plot.status];
            return (
              <g key={plot.id}>
                <rect
                  x={plot.x}
                  y={plot.y}
                  width={plot.w}
                  height={plot.h}
                  rx="8"
                  fill="#FFFFFF"
                  stroke="#DFD7C8"
                  strokeWidth="1.2"
                />
                <g data-plot-fill>
                  <rect
                    x={plot.x}
                    y={plot.y}
                    width={plot.w}
                    height={plot.h}
                    rx="8"
                    fill={palette.fill}
                    stroke={palette.stroke}
                    strokeWidth="1.3"
                  />
                  <text
                    x={plot.x + 12}
                    y={plot.y + 24}
                    fill={palette.text}
                    fontSize="12.5"
                    fontWeight="700"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {plot.id}
                  </text>
                  <text
                    x={plot.x + 12}
                    y={plot.y + 42}
                    fill={palette.text}
                    fillOpacity="0.9"
                    fontSize="10"
                  >
                    {palette.label}
                  </text>
                  <text
                    x={plot.x + 12}
                    y={plot.y + 57}
                    fill={palette.text}
                    fillOpacity="0.78"
                    fontSize="9.5"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {plot.area} sf
                  </text>
                </g>
              </g>
            );
          })}

          {/* Soft vertical scroll-sync light sweep */}
          <rect
            data-map-sweep
            x="0"
            y="18"
            width="28"
            height="294"
            fill="#C25934"
            fillOpacity="0.12"
          />
        </svg>
      </div>
    </SceneFrame>
  );
}
