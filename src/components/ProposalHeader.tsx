import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { filmAudio } from '../lib/filmAudio';

export type SiteRoute =
  | 'home'
  | 'erp-wrapper'
  | 'excel-automation'
  | 'chatbot'
  | 'web-cloud'
  | 'custom-automation';

interface ProposalHeaderProps {
  activeRoute: SiteRoute;
  scrollProgress: number;
  onNavigate: (route: SiteRoute) => void;
  onJumpToBooking: () => void;
}

const ROUTES: { id: SiteRoute; code: string; label: string }[] = [
  { id: 'home', code: '00', label: 'Overview' },
  { id: 'erp-wrapper', code: '01', label: 'ERP Wrapper' },
  { id: 'excel-automation', code: '02', label: 'Excel Mail' },
  { id: 'chatbot', code: '03', label: 'Chatbot' },
  { id: 'web-cloud', code: '04', label: 'Web & Cloud' },
  { id: 'custom-automation', code: '05', label: 'Custom' },
];

export function ProposalHeader({
  activeRoute,
  scrollProgress,
  onNavigate,
  onJumpToBooking,
}: ProposalHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleSelect = (route: SiteRoute) => {
    filmAudio.playClick();
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-50 px-2.5 pt-2 sm:px-4 lg:px-5">
      {/* Sleek Studio Dark-Glass Floating Top Bar (Aha! Concepts aesthetic) */}
      <div className="relative mx-auto w-full overflow-hidden rounded-2xl border border-white/12 bg-[#0E1612]/90 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.65)] backdrop-blur-xl">
        <div className="flex h-12 sm:h-13 items-center justify-between gap-3 px-3 sm:px-5">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleSelect('home');
            }}
            className="group flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FDE68A]"
          >
            <svg
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="h-7 w-7 transition-transform duration-300 group-hover:rotate-90"
            >
              <rect x="2" y="2" width="24" height="24" rx="6" fill="#1B5E3C" />
              <path
                d="M8.5 19.5 V8.5 L19.5 19.5 V8.5"
                stroke="#FFFFFF"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="19.5" cy="8.5" r="2.2" fill="#FDE68A" />
            </svg>
            <span className="font-display text-base font-bold tracking-tight text-white">
              Nhurdel
            </span>
          </a>

          {/* Zone 2: Precision Single-Line Studio Nav */}
          <nav
            aria-label="Primary pages"
            className="hidden lg:flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1"
          >
            {ROUTES.map((route) => {
              const active = activeRoute === route.id;
              return (
                <a
                  key={route.id}
                  href={`#/${route.id === 'home' ? '' : route.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(route.id);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`group flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A] ${
                    active
                      ? 'bg-white text-[#0B120E] shadow-sm'
                      : 'text-[#B5C7BD] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span
                    className={`tabular-nums-mono text-[10px] transition-colors ${
                      active
                        ? 'text-[#C25934]'
                        : 'text-[#6EE7B7]/75 group-hover:text-[#FDE68A]'
                    }`}
                  >
                    {route.code}
                  </span>
                  <span>{route.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                filmAudio.playClick();
                setMobileOpen(false);
                onJumpToBooking();
              }}
              className="btn-creative inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-[#C25934] px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#A54725] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A]"
            >
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book Discovery</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => {
                filmAudio.playClick();
                setMobileOpen((prev) => !prev);
              }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-white lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Hairline Cinema Scroll Gauge */}
        <div className="h-[2.5px] w-full bg-white/10" aria-hidden="true">
          <div
            className="h-full origin-left bg-gradient-to-r from-[#6EE7B7] via-[#FDE68A] to-[#F97316] transition-transform duration-150 will-change-transform"
            style={{ transform: `scaleX(${Math.max(0.03, Math.min(1, scrollProgress))})` }}
          />
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile pages"
            className="border-t border-white/10 bg-[#0E1612] px-4 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {ROUTES.map((route) => {
                const active = activeRoute === route.id;
                return (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => handleSelect(route.id)}
                    className={`flex min-h-11 items-center gap-2.5 rounded-xl px-3.5 text-left text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-white text-[#0B120E]'
                        : 'text-[#E8F1EC] hover:bg-white/10'
                    }`}
                  >
                    <span
                      className={`tabular-nums-mono text-xs ${
                        active ? 'text-[#C25934]' : 'text-[#6EE7B7]'
                      }`}
                    >
                      {route.code}
                    </span>
                    <span>{route.label}</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  filmAudio.playClick();
                  setMobileOpen(false);
                  onJumpToBooking();
                }}
                className="btn-creative mt-2 flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-[#C25934] px-4 text-sm font-semibold text-white"
              >
                <span>Book Discovery</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
