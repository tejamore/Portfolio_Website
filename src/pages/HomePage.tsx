import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { filmAudio } from '../lib/filmAudio';
import { type SiteRoute } from '../components/ProposalHeader';
import { NhurdelInteractiveFilm } from '../components/NhurdelInteractiveFilm';
import { WhoKineticSection } from '../components/WhoKineticSection';
import {
  DarkDiscoveryFinale,
  DarkSprintTrack,
} from '../components/CinemaWorkflowShowcase';

interface HomePageProps {
  showTechnical: boolean;
  onNavigate: (route: SiteRoute) => void;
}

interface CinemaChannel {
  id: Exclude<SiteRoute, 'home'>;
  code: string;
  shortLabel: string;
  title: string;
  outcome: string;
  accentHex: string;
}

const CHANNELS: CinemaChannel[] = [
  {
    id: 'erp-wrapper',
    code: '01',
    shortLabel: 'ERP Wrapper',
    title: 'ERP Wrapper · Property & Factory',
    outcome: 'Read-only sync · Flat Lock → Keys · SO → Challan',
    accentHex: '#6EE7B7',
  },
  {
    id: 'excel-automation',
    code: '02',
    shortLabel: 'Excel Mail',
    title: 'Excel & 08:30 AM Mail',
    outcome: 'Locked sheets → Daily PDF briefs on autopilot',
    accentHex: '#FDE68A',
  },
  {
    id: 'chatbot',
    code: '03',
    shortLabel: 'Ops Bot',
    title: 'WhatsApp Operations Bot',
    outcome: 'Role-checked ERP answers in 1.2 seconds',
    accentHex: '#34D399',
  },
  {
    id: 'web-cloud',
    code: '04',
    shortLabel: 'Web & Cloud',
    title: 'Web Apps & Managed Cloud',
    outcome: 'Fast HTTPS portals · Instant lead sync',
    accentHex: '#6EE7B7',
  },
  {
    id: 'custom-automation',
    code: '05',
    shortLabel: 'Custom',
    title: 'Custom Rule Automation',
    outcome: 'Built around your exact approvals & workflows',
    accentHex: '#F97316',
  },
];

function CinemaBlueprintSvg({ channelId }: { channelId: CinemaChannel['id'] }) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const pkts = svg.querySelectorAll('[data-proj-pkt]');
      pkts.forEach((pkt, idx) => {
        gsap.fromTo(
          pkt,
          { x: 0, opacity: 0.25 },
          {
            x: 340,
            opacity: 1,
            duration: 2.0,
            delay: idx * 0.6,
            repeat: -1,
            repeatDelay: 0.3,
            ease: 'power1.inOut',
          }
        );
      });
    }, svgRef);

    return () => ctx.revert();
  }, [channelId]);

  if (channelId === 'erp-wrapper') {
    return (
      <svg
        ref={svgRef}
        viewBox="0 0 460 220"
        fill="none"
        aria-label="Live animated blueprint of ERP Wrapper"
        className="h-auto w-full"
      >
        <path d="M0 55 H460 M0 110 H460 M0 165 H460" stroke="#1E2D25" strokeWidth="1" />
        <path d="M115 0 V220 M230 0 V220 M345 0 V220" stroke="#1E2D25" strokeWidth="1" />
        <line x1="60" y1="110" x2="400" y2="110" stroke="#2F7A53" strokeWidth="2.2" strokeDasharray="5 5" />

        <rect x="20" y="64" width="96" height="92" rx="12" fill="#131E18" stroke="#3D594B" strokeWidth="1.5" />
        <text x="68" y="102" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          LOCAL ERP
        </text>
        <text x="68" y="124" textAnchor="middle" fill="#FDE68A" fontSize="9" fontFamily="IBM Plex Mono, monospace">
          0% Changed
        </text>

        <rect x="166" y="54" width="124" height="112" rx="14" fill="#1B5E3C" stroke="#6EE7B7" strokeWidth="1.6" />
        <text x="228" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          NHURDEL
        </text>
        <text x="228" y="120" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          READ-ONLY SYNC
        </text>

        <rect x="334" y="32" width="108" height="68" rx="12" fill="#231D11" stroke="#F59E0B" strokeWidth="1.5" />
        <text x="388" y="62" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          FLATS → KEYS
        </text>
        <text x="388" y="80" textAnchor="middle" fill="#D8CEBC" fontSize="9">
          Property Seller
        </text>

        <rect x="334" y="120" width="108" height="68" rx="12" fill="#11241B" stroke="#6EE7B7" strokeWidth="1.5" />
        <text x="388" y="150" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          SO → CHALLAN
        </text>
        <text x="388" y="168" textAnchor="middle" fill="#D8CEBC" fontSize="9">
          Manufacturing
        </text>

        <g data-proj-pkt className="packet-glow">
          <circle cx="60" cy="110" r="10" fill="#F97316" fillOpacity="0.32" />
          <circle cx="60" cy="110" r="4.8" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
        <g data-proj-pkt className="packet-glow">
          <circle cx="60" cy="110" r="8" fill="#6EE7B7" fillOpacity="0.28" />
          <circle cx="60" cy="110" r="4" fill="#6EE7B7" stroke="#070C09" strokeWidth="1.2" />
        </g>
      </svg>
    );
  }

  if (channelId === 'excel-automation') {
    return (
      <svg
        ref={svgRef}
        viewBox="0 0 460 220"
        fill="none"
        aria-label="Live animated blueprint of Excel and Mail Automation"
        className="h-auto w-full"
      >
        <path d="M0 55 H460 M0 110 H460 M0 165 H460" stroke="#1E2D25" strokeWidth="1" />
        <line x1="60" y1="110" x2="400" y2="110" stroke="#F59E0B" strokeWidth="2.2" strokeDasharray="5 5" />

        <rect x="20" y="58" width="104" height="104" rx="12" fill="#11241B" stroke="#2F7A53" strokeWidth="1.5" />
        <text x="72" y="102" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          6 SHEETS
        </text>
        <text x="72" y="124" textAnchor="middle" fill="#FDE68A" fontSize="9" fontFamily="IBM Plex Mono, monospace">
          Formula Lock
        </text>

        <rect x="166" y="50" width="128" height="120" rx="14" fill="#231D11" stroke="#F59E0B" strokeWidth="1.6" />
        <text x="230" y="96" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          08:30 AM
        </text>
        <text x="230" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="10">
          Auto PDF Brief
        </text>

        <rect x="334" y="54" width="108" height="112" rx="12" fill="#241510" stroke="#F97316" strokeWidth="1.5" />
        <path d="M350 74 L388 98 L426 74" stroke="#F97316" strokeWidth="2.2" />
        <text x="388" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
          AUTO MAIL ✓
        </text>

        <g data-proj-pkt className="packet-glow">
          <circle cx="60" cy="110" r="10" fill="#F59E0B" fillOpacity="0.32" />
          <circle cx="60" cy="110" r="4.8" fill="#FDE68A" stroke="#070C09" strokeWidth="1.4" />
        </g>
      </svg>
    );
  }

  if (channelId === 'chatbot') {
    return (
      <svg
        ref={svgRef}
        viewBox="0 0 460 220"
        fill="none"
        aria-label="Live animated blueprint of Operations Chatbot"
        className="h-auto w-full"
      >
        <path d="M0 55 H460 M0 110 H460 M0 165 H460" stroke="#1E2D25" strokeWidth="1" />
        <line x1="60" y1="110" x2="400" y2="110" stroke="#34D399" strokeWidth="2.2" strokeDasharray="5 5" />

        <rect x="20" y="58" width="106" height="104" rx="12" fill="#131E18" stroke="#25D366" strokeWidth="1.5" />
        <text x="73" y="100" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          WHATSAPP
        </text>
        <text x="73" y="122" textAnchor="middle" fill="#FDE68A" fontSize="9.5">
          “Flat 402?”
        </text>

        <rect x="166" y="50" width="128" height="120" rx="14" fill="#241510" stroke="#F97316" strokeWidth="1.6" />
        <text x="230" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          ROLE GATE
        </text>
        <text x="230" y="120" textAnchor="middle" fill="#FDE68A" fontSize="9.5">
          Live ERP Query
        </text>

        <rect x="334" y="54" width="108" height="112" rx="12" fill="#11241B" stroke="#34D399" strokeWidth="1.5" />
        <text x="388" y="100" textAnchor="middle" fill="#6EE7B7" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          1.2 SEC
        </text>
        <text x="388" y="122" textAnchor="middle" fill="#FFFFFF" fontSize="10">
          Verified ✓
        </text>

        <g data-proj-pkt className="packet-glow">
          <circle cx="60" cy="110" r="10" fill="#34D399" fillOpacity="0.32" />
          <circle cx="60" cy="110" r="4.8" fill="#6EE7B7" stroke="#070C09" strokeWidth="1.4" />
        </g>
      </svg>
    );
  }

  if (channelId === 'custom-automation') {
    return (
      <svg
        ref={svgRef}
        viewBox="0 0 460 220"
        fill="none"
        aria-label="Live animated blueprint of Custom Automation"
        className="h-auto w-full"
      >
        <path d="M0 55 H460 M0 110 H460 M0 165 H460" stroke="#1E2D25" strokeWidth="1" />
        <line x1="60" y1="110" x2="400" y2="110" stroke="#F97316" strokeWidth="2.2" strokeDasharray="5 5" />

        <rect x="20" y="56" width="104" height="108" rx="12" fill="#131E18" stroke="#3D594B" strokeWidth="1.5" />
        <text x="72" y="102" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          YOUR OPS
        </text>
        <text x="72" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="9.5">
          Exact Rules
        </text>

        <rect x="166" y="48" width="128" height="124" rx="14" fill="#241510" stroke="#F97316" strokeWidth="1.6" />
        <text x="230" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          CUSTOM ENGINE
        </text>
        <text x="230" y="120" textAnchor="middle" fill="#FDE68A" fontSize="9.5">
          Tailored Flow
        </text>

        <rect x="334" y="54" width="108" height="112" rx="12" fill="#11241B" stroke="#6EE7B7" strokeWidth="1.5" />
        <text x="388" y="100" textAnchor="middle" fill="#6EE7B7" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          AUTO FLOW
        </text>
        <text x="388" y="122" textAnchor="middle" fill="#FFFFFF" fontSize="9.5">
          PDF · Mail · Bot
        </text>

        <g data-proj-pkt className="packet-glow">
          <circle cx="60" cy="110" r="10" fill="#F97316" fillOpacity="0.32" />
          <circle cx="60" cy="110" r="4.8" fill="#FDE68A" stroke="#070C09" strokeWidth="1.4" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 460 220"
      fill="none"
      aria-label="Live animated blueprint of Web and Cloud Hosting"
      className="h-auto w-full"
    >
      <path d="M0 55 H460 M0 110 H460 M0 165 H460" stroke="#1E2D25" strokeWidth="1" />
      <line x1="60" y1="110" x2="400" y2="110" stroke="#6EE7B7" strokeWidth="2.2" strokeDasharray="5 5" />

      <rect x="20" y="56" width="104" height="108" rx="12" fill="#131E18" stroke="#3D594B" strokeWidth="1.5" />
      <text x="72" y="102" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        ANY SECTOR
      </text>
      <text x="72" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="9.5">
        Web + Portals
      </text>

      <rect x="166" y="48" width="128" height="124" rx="14" fill="#1B5E3C" stroke="#6EE7B7" strokeWidth="1.6" />
      <text x="230" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        CLOUD EDGE
      </text>
      <text x="230" y="120" textAnchor="middle" fill="#FDE68A" fontSize="9.5">
        HTTPS · Auto-Scale
      </text>

      <rect x="334" y="54" width="108" height="112" rx="12" fill="#231D11" stroke="#F59E0B" strokeWidth="1.5" />
      <text x="388" y="100" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        &lt; 1.2s LOAD
      </text>
      <text x="388" y="122" textAnchor="middle" fill="#FFFFFF" fontSize="10">
        Lead Sync ✓
      </text>

      <g data-proj-pkt className="packet-glow">
        <circle cx="60" cy="110" r="10" fill="#6EE7B7" fillOpacity="0.3" />
        <circle cx="60" cy="110" r="4.8" fill="#6EE7B7" stroke="#070C09" strokeWidth="1.4" />
      </g>
    </svg>
  );
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeChannelIdx, setActiveChannelIdx] = useState(0);
  const reelRef = useRef<HTMLDivElement>(null);
  const activeChannel = CHANNELS[activeChannelIdx];

  const handleTabMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  useEffect(() => {
    const el = reelRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 26, opacity: 0.1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 84%', once: true },
        }
      );
    }, reelRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[#070C09] text-[#F4F7F5]">
      {/* Act 01: Full-Viewport Interactive Browser-Rendered Film ("The Click" Style) */}
      <NhurdelInteractiveFilm onNavigate={onNavigate} />

      {/* Act 02: Scroll-Scrubbed Kinetic #who Manifesto (Aha! Concepts Style) */}
      <WhoKineticSection />

      {/* Act 03: Full-Bleed Dark Interactive System Reel (All 5 Existing Workflows, New Visual Format) */}
      <section
        id="work"
        aria-label="Interactive workflow reel"
        className="border-b border-white/10 bg-[#070C09] py-14 sm:py-22"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="tabular-nums-mono text-xs font-bold uppercase tracking-[0.22em] text-[#6EE7B7]">
                02 · Systems
              </span>
              <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                Tap a workflow. Watch it run.
              </h2>
            </div>
            <span className="tabular-nums-mono text-xs text-[#8CA698]">
              05 Modules · Sample data
            </span>
          </div>

          <div
            ref={reelRef}
            className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch"
          >
            {/* Mobile Horizontal Touch Filmstrip */}
            <div
              role="tablist"
              aria-label="Select workflow"
              className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:hidden"
            >
              {CHANNELS.map((ch, idx) => {
                const selected = idx === activeChannelIdx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      filmAudio.playClick();
                      setActiveChannelIdx(idx);
                    }}
                    className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      selected
                        ? 'border-white bg-white text-[#070C09]'
                        : 'border-white/15 bg-white/5 text-[#D2E0D8]'
                    }`}
                  >
                    <span
                      className={`tabular-nums-mono text-[10px] font-bold ${
                        selected ? 'text-[#C25934]' : 'text-[#6EE7B7]'
                      }`}
                    >
                      {ch.code}
                    </span>
                    <span>{ch.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Left 4 Cols: Sleek Dark Index Rail */}
            <div className="hidden lg:flex flex-col justify-between gap-2.5 lg:col-span-4">
              {CHANNELS.map((ch, idx) => {
                const selected = idx === activeChannelIdx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onMouseEnter={() => setActiveChannelIdx(idx)}
                    onFocus={() => setActiveChannelIdx(idx)}
                    onMouseMove={handleTabMove}
                    onClick={() => {
                      filmAudio.playClick();
                      setActiveChannelIdx(idx);
                    }}
                    className={`switchboard-tab flex min-h-15 items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all ${
                      selected
                        ? 'border-white/35 bg-[#13221A] text-white shadow-xl'
                        : 'border-white/10 bg-[#0D1511] text-[#9BB3A6] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="tabular-nums-mono text-xs font-bold shrink-0"
                        style={{ color: ch.accentHex }}
                      >
                        {ch.code}
                      </span>
                      <span className="font-display text-base font-bold tracking-tight truncate">
                        {ch.shortLabel}
                      </span>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        selected ? 'translate-x-1 text-[#FDE68A]' : 'opacity-30'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Dominant Dark Cinema Blueprint Stage */}
            <div className="lg:col-span-8 flex flex-col justify-between rounded-3xl border border-white/15 bg-[radial-gradient(circle_at_50%_20%,rgba(27,94,60,0.22),rgba(11,18,14,0.98)_74%)] p-4 sm:p-6 shadow-2xl">
              <div
                key={activeChannel.id}
                className="animate-projector-reveal flex h-full flex-col justify-between gap-5"
              >
                <div className="rounded-2xl border border-white/10 bg-[#09100C] p-2.5 sm:p-4">
                  <CinemaBlueprintSvg channelId={activeChannel.id} />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display text-lg sm:text-2xl font-bold text-white">
                      {activeChannel.title}
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm text-[#9AB3A5]">
                      {activeChannel.outcome}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      filmAudio.playClick();
                      onNavigate(activeChannel.id);
                    }}
                    className="btn-creative inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#C25934] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#A54725]"
                  >
                    <span>Open Deep Dive</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Act 04: Dark Kinetic 4-Week Delivery Track */}
      <DarkSprintTrack />

      {/* Act 05: Dark Cinema Discovery Finale */}
      <DarkDiscoveryFinale />
    </div>
  );
}
