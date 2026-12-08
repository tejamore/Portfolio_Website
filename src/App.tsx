import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Code2 } from 'lucide-react';
import { PROPOSAL_SCENES } from './data/proposalScenes';
import { ProposalHeader } from './components/ProposalHeader';
import { DataPacketRail } from './components/DataPacketRail';
import { Scene01Opening } from './scenes/Scene01Opening';
import { Scene02Questions } from './scenes/Scene02Questions';
import { Scene03Solution } from './scenes/Scene03Solution';
import { Scene04Server } from './scenes/Scene04Server';
import { Scene05PlotInventory } from './scenes/Scene05PlotInventory';
import { Scene06SalesCollections } from './scenes/Scene06SalesCollections';
import { Scene07Projects } from './scenes/Scene07Projects';
import { Scene08AlertStory } from './scenes/Scene08AlertStory';
import { Scene09Safety } from './scenes/Scene09Safety';
import { Scene10Roadmap } from './scenes/Scene10Roadmap';
import { Scene11NextStep } from './scenes/Scene11NextStep';

const SCENE_COMPONENTS = [
  Scene01Opening,
  Scene02Questions,
  Scene03Solution,
  Scene04Server,
  Scene05PlotInventory,
  Scene06SalesCollections,
  Scene07Projects,
  Scene08AlertStory,
  Scene09Safety,
  Scene10Roadmap,
  Scene11NextStep,
];

export default function App() {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [presentationMode, setPresentationMode] = useState(false);
  const [showTechnical, setShowTechnical] = useState(false);

  const totalScenes = PROPOSAL_SCENES.length;

  const jumpToScene = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(totalScenes - 1, index));
      setActiveSceneIndex(clamped);

      if (presentationMode) {
        setScrollProgress((clamped + 1) / totalScenes);
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        const target = document.getElementById(PROPOSAL_SCENES[clamped].id);
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [presentationMode, totalScenes]
  );

  useEffect(() => {
    if (presentationMode) {
      setScrollProgress((activeSceneIndex + 1) / totalScenes);
      return;
    }

    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(nextProgress);

      const viewportMid = window.innerHeight * 0.42;
      let detected = 0;
      PROPOSAL_SCENES.forEach((scene, idx) => {
        const el = document.getElementById(scene.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMid) {
          detected = idx;
        }
      });
      setActiveSceneIndex(detected);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [activeSceneIndex, presentationMode, totalScenes]);

  useEffect(() => {
    if (!presentationMode) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }

      if (
        event.key === 'ArrowRight' ||
        event.key === 'ArrowDown' ||
        event.key === 'PageDown'
      ) {
        event.preventDefault();
        setActiveSceneIndex((prev) => Math.min(totalScenes - 1, prev + 1));
      } else if (
        event.key === 'ArrowLeft' ||
        event.key === 'ArrowUp' ||
        event.key === 'PageUp'
      ) {
        event.preventDefault();
        setActiveSceneIndex((prev) => Math.max(0, prev - 1));
      } else if (event.key === 'Escape') {
        setPresentationMode(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [presentationMode, totalScenes]);

  const handleTogglePresentation = () => {
    setPresentationMode((prev) => {
      const entering = !prev;
      if (entering) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return entering;
    });
  };

  const currentSceneMeta = PROPOSAL_SCENES[activeSceneIndex] ?? PROPOSAL_SCENES[0];
  const ActiveSceneComponent = SCENE_COMPONENTS[activeSceneIndex] ?? Scene01Opening;

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#18221D] paper-grid">
      <ProposalHeader
        activeSceneIndex={activeSceneIndex}
        scrollProgress={scrollProgress}
        presentationMode={presentationMode}
        onTogglePresentationMode={handleTogglePresentation}
        onJumpToScene={jumpToScene}
      />

      {/* Persistent glowing data packet rail */}
      <DataPacketRail
        packetStageIndex={currentSceneMeta.packetStageIndex}
        scrollProgress={scrollProgress}
      />

      {/* Unobtrusive IT technical details toggle */}
      <div className="fixed bottom-4 left-4 z-40">
        <button
          type="button"
          role="switch"
          aria-checked={showTechnical}
          onClick={() => setShowTechnical((prev) => !prev)}
          className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#1B5E3C] ${
            showTechnical
              ? 'border-[#1B5E3C] bg-[#1B5E3C] text-white'
              : 'border-[#DFD7C8] bg-white/95 text-[#3D4A43] hover:bg-[#EFEAE0]'
          }`}
        >
          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>IT Specs</span>
        </button>
      </div>

      {/* Main Pure Visual Scenes */}
      <main>
        {presentationMode ? (
          <ActiveSceneComponent
            showTechnical={showTechnical}
            presentationMode={true}
            isActive={true}
          />
        ) : (
          SCENE_COMPONENTS.map((SceneComponent, idx) => (
            <SceneComponent
              key={PROPOSAL_SCENES[idx].id}
              showTechnical={showTechnical}
              presentationMode={false}
            />
          ))
        )}
      </main>

      {/* Presentation Mode bottom controls (no extra site-info footer in scroll mode) */}
      {presentationMode && (
        <div className="sticky bottom-0 z-40 border-t border-[#DFD7C8] bg-[#F8F5EE]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => jumpToScene(activeSceneIndex - 1)}
              disabled={activeSceneIndex === 0}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#DFD7C8] bg-white px-4 py-2 text-sm font-medium text-[#18221D] whitespace-nowrap disabled:opacity-40 hover:bg-[#EFEAE0]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Prev</span>
            </button>

            <span className="tabular-nums-mono text-xs font-semibold text-[#526058]">
              {currentSceneMeta.number} / {String(totalScenes).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => jumpToScene(activeSceneIndex + 1)}
              disabled={activeSceneIndex === totalScenes - 1}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#1B5E3C] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap disabled:opacity-40 hover:bg-[#14492E]"
            >
              <span>Next</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
