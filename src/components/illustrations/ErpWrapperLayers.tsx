import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/gsap';

export interface ErpLayerItem {
  id: string;
  tier: string;
  title: string;
  shortTitle: string;
  summary: string;
  capabilities: string[];
  outcome: string;
}

interface ErpWrapperLayersProps {
  layers: ErpLayerItem[];
  activeLayerId: string;
  onSelectLayer: (id: string) => void;
}

export function ErpWrapperLayers({
  layers,
  activeLayerId,
  onSelectLayer,
}: ErpWrapperLayersProps) {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = stackRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const topTier = root.querySelector<HTMLElement>('[data-tier-index="0"]');
      const midTier = root.querySelector<HTMLElement>('[data-tier-index="1"]');
      const baseTier = root.querySelector<HTMLElement>('[data-tier-index="2"]');
      const connectors = root.querySelectorAll<HTMLElement>('[data-tier-connector]');

      // Scroll-driven layer expansion: starts compressed and opens cleanly into 3 legible strata
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 80%',
          end: 'center 48%',
          scrub: 0.6,
        },
      });

      tl.fromTo(
        topTier,
        { y: 26, opacity: 0.55 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      )
        .fromTo(
          midTier,
          { y: 8, opacity: 0.65 },
          { y: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          baseTier,
          { y: -18, opacity: 0.85 },
          { y: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          connectors,
          { opacity: 0, scaleY: 0.4 },
          { opacity: 1, scaleY: 1, ease: 'none' },
          0.2
        );
    }, stackRef);

    return () => ctx.revert();
  }, []);

  const tierVisualStyle = (id: string, isActive: boolean) => {
    if (id === 'operations') {
      return isActive
        ? 'border-[#F59E0B] bg-[#171E29]'
        : 'border-white/10 bg-[#121821] hover:border-white/20';
    }
    if (id === 'api') {
      return isActive
        ? 'border-[#14B8A6] bg-[#122026]'
        : 'border-white/10 bg-[#121821] hover:border-white/20';
    }
    return isActive
      ? 'border-[#94A3B8] bg-[#161D27]'
      : 'border-white/10 bg-[#111720] hover:border-white/20';
  };

  const tierAccentLabel = (id: string) => {
    if (id === 'operations') return 'text-[#F59E0B]';
    if (id === 'api') return 'text-[#14B8A6]';
    return 'text-[#CBD5E1]';
  };

  return (
    <div ref={stackRef} className="flex flex-col">
      {layers.map((layer, index) => {
        const isActive = layer.id === activeLayerId;
        return (
          <div key={layer.id} className="flex flex-col items-stretch">
            <button
              type="button"
              data-tier-index={index}
              onClick={() => onSelectLayer(layer.id)}
              aria-pressed={isActive}
              className={`group relative w-full rounded-xl border p-5 sm:p-6 text-left transition-colors duration-150 will-change-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${tierVisualStyle(
                layer.id,
                isActive
              )}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`tabular-nums-mono text-xs font-semibold ${tierAccentLabel(layer.id)}`}>
                  {layer.tier}
                </span>
                <span className="text-xs text-[#94A3B8]">
                  {isActive ? 'Selected layer' : 'Inspect layer'}
                </span>
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F1F5F9]">
                    {layer.shortTitle}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">{layer.title}</p>
                </div>

                {/* Custom architectural tier SVG glyph */}
                <svg
                  viewBox="0 0 64 40"
                  fill="none"
                  aria-hidden="true"
                  className="h-10 w-16 shrink-0"
                >
                  {layer.id === 'operations' && (
                    <>
                      <rect x="4" y="5" width="24" height="13" rx="2" stroke="#F59E0B" strokeWidth="1.4" />
                      <rect x="34" y="5" width="26" height="13" rx="2" stroke="#F59E0B" strokeOpacity="0.65" strokeWidth="1.4" />
                      <rect x="4" y="23" width="56" height="12" rx="2" stroke="#94A3B8" strokeWidth="1.2" />
                    </>
                  )}
                  {layer.id === 'api' && (
                    <>
                      <path d="M8 20 H56" stroke="#14B8A6" strokeWidth="1.5" strokeDasharray="4 3" />
                      <rect x="20" y="9" width="24" height="22" rx="4" fill="#0B0F14" stroke="#14B8A6" strokeWidth="1.5" />
                      <circle cx="32" cy="20" r="3.5" fill="#14B8A6" />
                    </>
                  )}
                  {layer.id === 'erp' && (
                    <>
                      <ellipse cx="32" cy="11" rx="22" ry="5.5" stroke="#94A3B8" strokeWidth="1.4" />
                      <path d="M10 11 V29 C10 32.2 19.8 34.5 32 34.5 C44.2 34.5 54 32.2 54 29 V11" stroke="#94A3B8" strokeWidth="1.4" />
                      <path d="M10 20 C10 23.2 19.8 25.5 32 25.5 C44.2 25.5 54 23.2 54 20" stroke="#64748B" strokeWidth="1.2" />
                    </>
                  )}
                </svg>
              </div>
            </button>

            {/* Bi-directional vertical flow connector between strata */}
            {index < layers.length - 1 && (
              <div
                data-tier-connector
                className="flex items-center justify-center py-2.5 will-change-transform"
                aria-hidden="true"
              >
                <div className="flex items-center gap-3 text-xs text-[#94A3B8]">
                  <svg viewBox="0 0 24 28" fill="none" className="h-7 w-6">
                    <path d="M8 3 V25 M4 8 L8 3 L12 8" stroke="#14B8A6" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M16 25 V3 M12 20 L16 25 L20 20" stroke="#F59E0B" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>
                    {index === 0
                      ? 'Validated forms, approvals & alerts'
                      : 'Scheduled or live read/write sync'}
                  </span>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
