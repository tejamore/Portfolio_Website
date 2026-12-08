import { PACKET_STAGES } from '../data/proposalScenes';

interface DataPacketRailProps {
  packetStageIndex: number;
  scrollProgress: number;
}

export function DataPacketRail({
  packetStageIndex,
  scrollProgress,
}: DataPacketRailProps) {
  // Full 0..1 journey smoothly glides the single glowing packet from top (12) to bottom (260)
  const clampedY = Math.min(260, Math.max(12, 12 + scrollProgress * 248));

  return (
    <aside
      aria-label="Data packet journey"
      className="pointer-events-none fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-end gap-2"
    >
      <div className="rounded-xl border border-[#DFD7C8] bg-[#FFFFFF]/92 px-3.5 py-4 backdrop-blur-sm">
        <p className="text-[11px] font-medium text-[#526058] text-right mb-3">
          Data packet path
        </p>

        <div className="relative flex items-stretch gap-3">
          {/* Stage labels */}
          <ul className="flex flex-col justify-between py-1 text-right text-[11px] leading-none h-[272px]">
            {PACKET_STAGES.map((stage, idx) => {
              const isActive = idx === packetStageIndex;
              const isPassed = idx < packetStageIndex;
              return (
                <li
                  key={stage.id}
                  className={`transition-colors duration-200 ${
                    isActive
                      ? 'font-semibold text-[#C25934]'
                      : isPassed
                        ? 'font-medium text-[#1B5E3C]'
                        : 'text-[#8C968F]'
                  }`}
                >
                  {stage.shortLabel}
                </li>
              );
            })}
          </ul>

          {/* Vertical SVG spine with ONE glowing moving data packet */}
          <svg
            viewBox="0 0 28 272"
            fill="none"
            className="h-[272px] w-7 shrink-0 overflow-visible"
            aria-hidden="true"
          >
            {/* Base track */}
            <line
              x1="14"
              y1="12"
              x2="14"
              y2="260"
              stroke="#DFD7C8"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Active trail */}
            <line
              x1="14"
              y1="12"
              x2="14"
              y2={clampedY}
              stroke="#1B5E3C"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Stage station nodes */}
            {PACKET_STAGES.map((stage, idx) => {
              const nodeY = 12 + (idx / (PACKET_STAGES.length - 1)) * 248;
              const isReached = idx <= packetStageIndex;
              return (
                <circle
                  key={stage.id}
                  cx="14"
                  cy={nodeY}
                  r={isReached ? 3.5 : 2.8}
                  fill={isReached ? '#1B5E3C' : '#F8F5EE'}
                  stroke={isReached ? '#1B5E3C' : '#C5BBA8'}
                  strokeWidth="1.5"
                />
              );
            })}

            {/* The ONE glowing traveling data packet (moves via transform only) */}
            <g
              className="packet-glow transition-transform duration-300 ease-out"
              style={{ transform: `translateY(${clampedY}px)` }}
            >
              <circle cx="14" cy="0" r="10" fill="#C25934" fillOpacity="0.2" />
              <circle cx="14" cy="0" r="5.5" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.6" />
              <circle cx="14" cy="0" r="2" fill="#FFF7ED" />
            </g>
          </svg>
        </div>
      </div>
    </aside>
  );
}
