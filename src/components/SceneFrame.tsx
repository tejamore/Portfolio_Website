import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import { PACKET_STAGES, type SceneMeta } from '../data/proposalScenes';

interface SceneFrameProps {
  scene: SceneMeta;
  headline: string;
  sampleNote?: string;
  showTechnical: boolean;
  presentationMode: boolean;
  children: ReactNode;
}

export function SceneFrame({
  scene,
  headline,
  sampleNote,
  showTechnical,
  presentationMode,
  children,
}: SceneFrameProps) {
  const activePacketStage = PACKET_STAGES[scene.packetStageIndex];

  return (
    <section
      id={scene.id}
      aria-labelledby={`${scene.id}-heading`}
      className={`relative border-b border-[#DFD7C8] ${
        presentationMode
          ? 'min-h-[calc(100vh-7.5rem)] flex items-center py-6'
          : 'min-h-[90vh] flex items-center py-12 sm:py-16 lg:py-20'
      }`}
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 xl:pr-44">
        {/* Ultra-clean minimal header above full-width dominant visual */}
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="tabular-nums-mono text-sm font-semibold text-[#C25934]">
              {scene.number}
            </span>
            <h2
              id={`${scene.id}-heading`}
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#18221D]"
            >
              {headline}
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#6B766F]">
            <span>{activePacketStage.shortLabel}</span>
            {sampleNote && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums-mono">{sampleNote}</span>
              </>
            )}
          </div>
        </div>

        {/* Giant Dominant Visual Stage */}
        <div className="w-full">{children}</div>

        {/* Optional IT Technical Drawer (strictly hidden unless toggled ON) */}
        {showTechnical && (
          <div className="mt-4 rounded-xl border border-[#1B5E3C]/25 bg-[#E8F1EC]/70 p-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {scene.technicalPoints.map((pt) => (
                <div
                  key={pt}
                  className="flex items-center gap-1.5 text-xs text-[#18221D]"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#1B5E3C]" aria-hidden="true" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
