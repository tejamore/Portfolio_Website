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

const ROUTES: { id: SiteRoute; label: string }[] = [
  { id: 'home', label: 'Architecture' },
  { id: 'erp-wrapper', label: 'ERP Wrapper' },
  { id: 'excel-automation', label: 'Excel & Mail' },
  { id: 'chatbot', label: 'Alerts & Bot' },
  { id: 'web-cloud', label: 'Web & Cloud' },
  { id: 'custom-automation', label: 'Custom ETL' },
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
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Clean Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="group flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
        >
          <svg
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="h-7 w-7 transition-transform duration-200 group-hover:scale-105"
          >
            <rect x="2" y="2" width="24" height="24" rx="6" fill="#0F172A" />
            <path
              d="M8.5 19.5 V8.5 L19.5 19.5 V8.5"
              stroke="#FFFFFF"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="19.5" cy="8.5" r="2.3" fill="#38BDF8" />
          </svg>
          <span className="font-display text-base font-bold tracking-tight text-[#0F172A]">
            Nhurdel
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary pages"
          className="hidden lg:flex items-center gap-1"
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
                className={`rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  active
                    ? 'bg-[#EFF6FF] font-semibold text-[#1D4ED8]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'
                }`}
              >
                {route.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onJumpToBooking();
            }}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-xs transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <span className="sm:hidden">Book</span>
            <span className="hidden sm:inline">Book Discovery</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F172A] hover:bg-slate-50 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Hairline Steel-Blue Scroll Progress Bar */}
      <div className="h-[2px] w-full bg-slate-100" aria-hidden="true">
        <div
          className="h-full origin-left bg-gradient-to-r from-[#0F172A] via-[#2563EB] to-[#0EA5E9] transition-transform duration-150 will-change-transform"
          style={{ transform: `scaleX(${Math.max(0.02, Math.min(1, scrollProgress))})` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile pages"
          className="border-t border-slate-200 bg-white px-4 py-3 shadow-lg lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {ROUTES.map((route) => {
              const active = activeRoute === route.id;
              return (
                <button
                  key={route.id}
                  type="button"
                  onClick={() => handleSelect(route.id)}
                  className={`flex min-h-11 items-center rounded-lg px-3.5 text-left text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {route.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJumpToBooking();
              }}
              className="mt-2 flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
            >
              <span>Book Discovery</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
