import { type ReactNode, useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { PACKET_STAGES, type SceneMeta } from '../data/proposalScenes';

interface SceneFrameProps {
  scene: SceneMeta;
  headline: string;
  sampleNote?: string;
  showTechnical: boolean;
  presentationMode: boolean;
  compact?: boolean;
  children: ReactNode;
}

export function SceneFrame({
  scene,
  headline,
  sampleNote,
  showTechnical,
  presentationMode,
  compact = false,
  children,
}: SceneFrameProps) {
  const activePacketStage = PACKET_STAGES[scene.packetStageIndex];
  const sectionRef = useRef<HTMLElement>(null);

  // Smooth Aha-style masked headline rise + gentle stage depth reveal on every scene site-wide
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || presentationMode || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const header = section.querySelector('[data-scene-head]');
      const stage = section.querySelector('[data-scene-stage]');

      if (header) {
        gsap.fromTo(
          header,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      if (stage) {
        gsap.fromTo(
          stage,
          { y: 28, opacity: 0.15, scale: 0.985 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: stage,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [presentationMode, scene.id]);

  return (
    <section
      id={scene.id}
      ref={sectionRef}
      aria-labelledby={`${scene.id}-heading`}
      className={`relative border-b border-[#D8CEBC] ${
        presentationMode
          ? 'min-h-[calc(100vh-7.5rem)] flex items-center py-6'
          : compact
            ? 'py-8 sm:py-12'
            : 'py-8 sm:py-14 lg:py-16'
      }`}
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 xl:pr-44">
        {/* Architectural Drafting Sheet Header */}
        <div
          data-scene-head
          className="mb-4 sm:mb-6 flex flex-wrap items-end justify-between gap-2 border-b border-dashed border-[#D8CEBC] pb-3 sm:pb-4 will-change-transform"
        >
          <div className="flex items-baseline gap-2.5 sm:gap-3.5">
            <span className="tabular-nums-mono inline-flex items-center justify-center rounded-md border border-[#141D18]/15 bg-[#141D18] px-2 py-0.5 text-[11px] sm:text-xs font-bold text-[#FDE68A]">
              {scene.number}
            </span>
            <h2
              id={`${scene.id}-heading`}
              className="font-display text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#141D18]"
            >
              {headline}
            </h2>
          </div>

          <div className="hidden sm:flex items-center gap-2 tabular-nums-mono text-[11px] uppercase tracking-wider text-[#5A6760]">
            <span>{activePacketStage.shortLabel}</span>
            {sampleNote && (
              <>
                <span aria-hidden="true">/</span>
                <span className="text-[#C25934] font-semibold">{sampleNote}</span>
              </>
            )}
          </div>
        </div>

        {/* Dominant Visual Stage with Signature Machined Corner Registration Brackets */}
        <div
          data-scene-stage
          className="blueprint-stage w-full rounded-2xl will-change-transform"
        >
          <span
            aria-hidden="true"
            className="blueprint-corner blueprint-corner-tl -top-1.5 -left-1.5 border-t-2 border-l-2 border-[#1B5E3C]/60 rounded-tl-sm"
          />
          <span
            aria-hidden="true"
            className="blueprint-corner blueprint-corner-tr -top-1.5 -right-1.5 border-t-2 border-r-2 border-[#1B5E3C]/60 rounded-tr-sm"
          />
          <span
            aria-hidden="true"
            className="blueprint-corner blueprint-corner-bl -bottom-1.5 -left-1.5 border-b-2 border-l-2 border-[#1B5E3C]/60 rounded-bl-sm"
          />
          <span
            aria-hidden="true"
            className="blueprint-corner blueprint-corner-br -bottom-1.5 -right-1.5 border-b-2 border-r-2 border-[#1B5E3C]/60 rounded-br-sm"
          />
          {children}
        </div>

        {/* Optional IT Technical Drawer (hidden unless IT Specs toggled ON) */}
        {showTechnical && (
          <div className="mt-4 rounded-xl border border-[#1B5E3C]/30 bg-[#141D18] p-4 text-[#E8F1EC]">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {scene.technicalPoints.map((pt) => (
                <div
                  key={pt}
                  className="flex items-center gap-1.5 text-xs text-[#E8F1EC]"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#6EE7B7]" aria-hidden="true" />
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
