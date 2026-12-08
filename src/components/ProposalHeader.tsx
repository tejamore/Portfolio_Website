import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Presentation, X } from 'lucide-react';
import { PROPOSAL_SCENES, type SceneMeta } from '../data/proposalScenes';

interface ProposalHeaderProps {
  activeSceneIndex: number;
  scrollProgress: number;
  presentationMode: boolean;
  onTogglePresentationMode: () => void;
  onJumpToScene: (index: number) => void;
}

export function ProposalHeader({
  activeSceneIndex,
  scrollProgress,
  presentationMode,
  onTogglePresentationMode,
  onJumpToScene,
}: ProposalHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const currentScene: SceneMeta = PROPOSAL_SCENES[activeSceneIndex] ?? PROPOSAL_SCENES[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleSelectScene = (idx: number) => {
    setMenuOpen(false);
    onJumpToScene(idx);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#DFD7C8] bg-[#F8F5EE]/95 backdrop-blur-md">
      {/* Hairline progress bar */}
      <div className="h-[3px] w-full bg-[#EAE3D5]" aria-hidden="true">
        <div
          className="h-full origin-left bg-[#C25934] transition-transform duration-150 will-change-transform"
          style={{ transform: `scaleX(${Math.max(0.03, Math.min(1, scrollProgress))})` }}
        />
      </div>

      {/* Strict 3-zone top bar */}
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Clean single wordmark */}
        <a
          href="#scene-01"
          onClick={(e) => {
            e.preventDefault();
            onJumpToScene(0);
          }}
          className="font-display text-base font-bold tracking-tight text-[#18221D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B5E3C]"
        >
          Nhurdel
        </a>

        {/* Zone 2: Minimal scene jump menu */}
        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-[#18221D] whitespace-nowrap shrink-0 transition-colors hover:bg-[#EFEAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E3C]"
          >
            <span className="tabular-nums-mono text-xs text-[#C25934] font-semibold">
              {currentScene.number} / {String(PROPOSAL_SCENES.length).padStart(2, '0')}
            </span>
            <span className="hidden sm:inline">{currentScene.title}</span>
            <ChevronDown
              className={`h-4 w-4 text-[#526058] transition-transform duration-150 ${
                menuOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {menuOpen && (
            <div
              role="menu"
              aria-label="Sections"
              className="absolute left-1/2 top-full mt-2 w-64 -translate-x-1/2 rounded-xl border border-[#DFD7C8] bg-white p-1.5 shadow-lg max-h-[75vh] overflow-y-auto"
            >
              {PROPOSAL_SCENES.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  role="menuitem"
                  onClick={() => handleSelectScene(idx)}
                  className={`flex w-full items-center rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    idx === activeSceneIndex
                      ? 'bg-[#E8F1EC] font-semibold text-[#14492E]'
                      : 'text-[#18221D] hover:bg-[#F8F5EE]'
                  }`}
                >
                  <span className="tabular-nums-mono mr-2.5 text-xs text-[#C25934]">
                    {scene.number}
                  </span>
                  <span>{scene.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Zone 3: Single primary action */}
        <button
          type="button"
          onClick={onTogglePresentationMode}
          className={`inline-flex min-h-9 items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E3C] ${
            presentationMode
              ? 'bg-[#C25934] text-white hover:bg-[#A54725]'
              : 'bg-[#1B5E3C] text-white hover:bg-[#14492E]'
          }`}
        >
          {presentationMode ? (
            <>
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Exit</span>
            </>
          ) : (
            <>
              <Presentation className="h-4 w-4" aria-hidden="true" />
              <span>Present</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
