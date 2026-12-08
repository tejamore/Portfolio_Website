import { ArrowRight } from 'lucide-react';
import { HeroConvergenceVisual } from '../components/illustrations/HeroConvergenceVisual';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative border-b hairline-dark bg-[#0B0F14] industrial-grid-bg"
    >
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8 lg:pt-20 lg:pb-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial proposition */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <p className="text-sm font-medium text-[#94A3B8]">
              Manufacturing · Real Estate · Built on Tally &amp; existing ERPs
            </p>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-[#F1F5F9] leading-[1.06] sm:text-5xl lg:text-[3.5rem]">
              Keep your ERP. Lose the chaos.
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#94A3B8] max-w-xl">
              Your team already enters numbers into Tally, Excel, or an ERP. Nhurdel pulls those
              scattered sheets, WhatsApp updates, and paper slips into one clear daily screen—so
              owners spot delays, stock shortages, and overdue payments before they hurt cash flow.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#roadmap-preview"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#F59E0B] px-6 py-3 text-sm font-semibold text-[#0B0F14] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FBBF24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
              >
                <span>Book a Discussion</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#erp-wrapper"
                className="inline-flex min-h-12 items-center rounded-lg border hairline-dark px-5 py-3 text-sm font-medium text-[#E2E8F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#121821] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
              >
                See how it wraps your ERP
              </a>
            </div>

            <div className="mt-10 w-full border-t hairline-dark pt-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-xs text-[#94A3B8]">Designed for</p>
                  <p className="mt-1 text-sm font-medium text-[#F1F5F9]">
                    Owners &amp; Operations Heads
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#94A3B8]">Deployment choice</p>
                  <p className="mt-1 text-sm font-medium text-[#F1F5F9]">
                    Web or Office-LAN Localhost
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right focal visual anchor */}
          <div className="lg:col-span-7">
            <HeroConvergenceVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
