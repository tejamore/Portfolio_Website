import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: 'Problems', href: '#problems' },
  { label: 'ERP Wrapper', href: '#erp-wrapper' },
  { label: 'Solutions', href: '#roadmap-preview' },
  { label: 'Live Demo', href: '#roadmap-preview' },
  { label: 'About', href: '#roadmap-preview' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b hairline-dark bg-[#0B0F14]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-[#F1F5F9] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]"
        >
          Nhurdel
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#94A3B8]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#F1F5F9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu trigger on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#roadmap-preview"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#F59E0B] px-4 py-2 text-sm font-semibold text-[#0B0F14] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FBBF24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            Book a Discussion
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border hairline-dark text-[#F1F5F9] md:hidden hover:bg-[#121821] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t hairline-dark bg-[#0B0F14] px-4 py-5 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-11 items-center rounded-md px-3 text-base font-medium text-[#CBD5E1] hover:bg-[#121821] hover:text-[#F1F5F9]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#roadmap-preview"
              onClick={handleLinkClick}
              className="mt-3 flex min-h-11 items-center justify-center rounded-lg bg-[#F59E0B] px-4 py-2.5 text-sm font-semibold text-[#0B0F14] hover:bg-[#FBBF24]"
            >
              Book a Discussion
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
