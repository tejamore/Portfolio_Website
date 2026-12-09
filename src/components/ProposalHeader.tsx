import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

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
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-50 px-2.5 pt-2 sm:px-4 lg:px-5">
      {/* Sculpted Floating Architectural Drafting Bar */}
      <div className="relative mx-auto w-full overflow-hidden rounded-2xl border border-[#141D18]/15 bg-[#FAF7F0]/92 shadow-[0_14px_34px_-20px_rgba(20,29,24,0.34)] backdrop-blur-md">
        <div className="flex h-12 sm:h-13 items-center justify-between gap-3 px-3 sm:px-5">
          {/* Zone 1: Custom Geometric Drafting Mark + Brand Wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleSelect('home');
            }}
            className="group flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B5E3C]"
          >
            <svg
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="h-7 w-7 transition-transform duration-300 group-hover:rotate-90"
            >
              <rect x="2" y="2" width="24" height="24" rx="6" fill="#141D18" />
              <path
                d="M8.5 19.5 V8.5 L19.5 19.5 V8.5"
                stroke="#F6F2E8"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="19.5" cy="8.5" r="2.2" fill="#C25934" />
            </svg>
            <span className="font-display text-base font-bold tracking-tight text-[#141D18]">
              Nhurdel
            </span>
          </a>

          {/* Zone 2: Indexed Precision Switchboard Nav */}
          <nav
            aria-label="Primary pages"
            className="hidden lg:flex items-center gap-1 rounded-xl border border-[#DFD7C8] bg-[#F2ECE0]/80 p-1"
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
                  className={`group flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E3C] ${
                    active
                      ? 'bg-[#141D18] text-white shadow-sm'
                      : 'text-[#4D5B53] hover:bg-white hover:text-[#141D18]'
                  }`}
                >
                  <span
                    className={`tabular-nums-mono text-[10px] transition-colors ${
                      active
                        ? 'text-[#FDE68A]'
                        : 'text-[#8C968F] group-hover:text-[#C25934]'
                    }`}
                  >
                    {route.code}
                  </span>
                  <span>{route.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Sculpted CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJumpToBooking();
              }}
              className="btn-creative inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-[#1B5E3C] px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#14492E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E3C]"
            >
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book Discovery</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DFD7C8] bg-white text-[#141D18] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Built-in Hairline Terracotta Progress Gauge along bottom edge */}
        <div className="h-[3px] w-full bg-[#E6DFD1]" aria-hidden="true">
          <div
            className="h-full origin-left bg-gradient-to-r from-[#1B5E3C] via-[#D97706] to-[#C25934] transition-transform duration-150 will-change-transform"
            style={{ transform: `scaleX(${Math.max(0.03, Math.min(1, scrollProgress))})` }}
          />
        </div>

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile pages"
            className="border-t border-[#DFD7C8] bg-[#FAF7F0] px-4 py-4 lg:hidden"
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
                        ? 'bg-[#141D18] text-white'
                        : 'text-[#141D18] hover:bg-[#ECE6D8]'
                    }`}
                  >
                    <span
                      className={`tabular-nums-mono text-xs ${
                        active ? 'text-[#FDE68A]' : 'text-[#C25934]'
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
                  setMobileOpen(false);
                  onJumpToBooking();
                }}
                className="btn-creative mt-2 flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-[#1B5E3C] px-4 text-sm font-semibold text-white"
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
