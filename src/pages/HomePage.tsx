import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { type SiteRoute } from '../components/ProposalHeader';
import {
  WorkflowDetailStrip,
  type DataProblemSolutionItem,
} from '../components/WorkflowDetailStrip';
import { NhurdelInteractiveFilm } from '../components/NhurdelInteractiveFilm';
import { Scene01Opening } from '../scenes/Scene01Opening';
import { Scene10Roadmap } from '../scenes/Scene10Roadmap';
import { Scene11NextStep } from '../scenes/Scene11NextStep';

interface HomePageProps {
  showTechnical: boolean;
  onNavigate: (route: SiteRoute) => void;
}

interface SwitchboardChannel {
  id: Exclude<SiteRoute, 'home'>;
  code: string;
  shortLabel: string;
  title: string;
  accentHex: string;
}

const CHANNELS: SwitchboardChannel[] = [
  {
    id: 'erp-wrapper',
    code: '01',
    shortLabel: 'ERP',
    title: 'ERP Wrapper',
    accentHex: '#1B5E3C',
  },
  {
    id: 'excel-automation',
    code: '02',
    shortLabel: 'Excel Mail',
    title: 'Excel & Mail',
    accentHex: '#D97706',
  },
  {
    id: 'chatbot',
    code: '03',
    shortLabel: 'Chatbot',
    title: 'Ops Chatbot',
    accentHex: '#C25934',
  },
  {
    id: 'web-cloud',
    code: '04',
    shortLabel: 'Web & Cloud',
    title: 'Web & Cloud',
    accentHex: '#2F7A53',
  },
  {
    id: 'custom-automation',
    code: '05',
    shortLabel: 'Custom',
    title: 'Custom Flow',
    accentHex: '#C25934',
  },
];

const CORE_DATA_PROBLEMS: DataProblemSolutionItem[] = [
  {
    number: '01',
    problem: 'Legacy ERP Sync',
    workflow: 'Read-only local mirror without touching ERP code.',
    outcome: 'Live views · Zero migration',
    accent: 'green',
  },
  {
    number: '02',
    problem: 'Daily Excel Mailer',
    workflow: 'Auto-validated sheets to PDF briefs.',
    outcome: '08:30 AM inbox-ready brief',
    accent: 'amber',
  },
  {
    number: '03',
    problem: 'WhatsApp Ops Bot',
    workflow: 'Role-checked live stock & plot lookups.',
    outcome: 'Verified reply in < 2 sec',
    accent: 'terracotta',
  },
  {
    number: '04',
    problem: 'Managed Web & Cloud',
    workflow: 'Fast responsive apps with instant lead sync.',
    outcome: 'Always-on SSL cloud portal',
    accent: 'green',
  },
];

function ProjectorBlueprintSvg({ channelId }: { channelId: SwitchboardChannel['id'] }) {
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
            duration: 2.1,
            delay: idx * 0.65,
            repeat: -1,
            repeatDelay: 0.35,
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
        <path d="M0 55 H460 M0 110 H460 M0 165 H460" stroke="#23332B" strokeWidth="1" />
        <path d="M115 0 V220 M230 0 V220 M345 0 V220" stroke="#23332B" strokeWidth="1" />
        <line x1="60" y1="110" x2="400" y2="110" stroke="#2F7A53" strokeWidth="2" strokeDasharray="5 5" />

        <rect x="20" y="64" width="96" height="92" rx="10" fill="#1E2B24" stroke="#3D594B" strokeWidth="1.5" />
        <text x="68" y="102" textAnchor="middle" fill="#F6F2E8" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          LOCAL ERP
        </text>
        <text x="68" y="124" textAnchor="middle" fill="#FDE68A" fontSize="9" fontFamily="IBM Plex Mono, monospace">
          Read-Only
        </text>

        <rect x="166" y="54" width="124" height="112" rx="12" fill="#1B5E3C" stroke="#6EE7B7" strokeWidth="1.6" />
        <text x="228" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          NHURDEL
        </text>
        <text x="228" y="120" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          CLEAN SYNC
        </text>

        <rect x="334" y="34" width="108" height="66" rx="10" fill="#2A2416" stroke="#D97706" strokeWidth="1.5" />
        <text x="388" y="64" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          SO → CHALLAN
        </text>
        <text x="388" y="82" textAnchor="middle" fill="#D8CEBC" fontSize="9">
          Factory
        </text>

        <rect x="334" y="120" width="108" height="66" rx="10" fill="#172A21" stroke="#6EE7B7" strokeWidth="1.5" />
        <text x="388" y="150" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          FLATS → KEYS
        </text>
        <text x="388" y="168" textAnchor="middle" fill="#D8CEBC" fontSize="9">
          Property Seller
        </text>

        <g data-proj-pkt className="packet-glow">
          <circle cx="60" cy="110" r="10" fill="#C25934" fillOpacity="0.3" />
          <circle cx="60" cy="110" r="4.8" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
        <g data-proj-pkt className="packet-glow">
          <circle cx="60" cy="110" r="8" fill="#FDE68A" fillOpacity="0.25" />
          <circle cx="60" cy="110" r="4" fill="#FDE68A" stroke="#141D18" strokeWidth="1.2" />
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
        <path d="M0 55 H460 M0 110 H460 M0 165 H460" stroke="#23332B" strokeWidth="1" />
        <line x1="60" y1="110" x2="400" y2="110" stroke="#D97706" strokeWidth="2" strokeDasharray="5 5" />

        <rect x="20" y="58" width="104" height="104" rx="10" fill="#172A21" stroke="#2F7A53" strokeWidth="1.5" />
        <text x="72" y="102" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          SHEETS
        </text>
        <text x="72" y="124" textAnchor="middle" fill="#FDE68A" fontSize="9" fontFamily="IBM Plex Mono, monospace">
          Locked
        </text>

        <rect x="166" y="50" width="128" height="120" rx="12" fill="#2A2416" stroke="#D97706" strokeWidth="1.6" />
        <text x="230" y="96" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          08:30 AM
        </text>
        <text x="230" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="10">
          Auto PDF Brief
        </text>

        <rect x="334" y="54" width="108" height="112" rx="10" fill="#2C1C16" stroke="#C25934" strokeWidth="1.5" />
        <path d="M350 74 L388 98 L426 74" stroke="#C25934" strokeWidth="2" />
        <text x="388" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
          AUTO MAIL
        </text>

        <g data-proj-pkt className="packet-glow">
          <circle cx="60" cy="110" r="10" fill="#D97706" fillOpacity="0.32" />
          <circle cx="60" cy="110" r="4.8" fill="#FDE68A" stroke="#141D18" strokeWidth="1.4" />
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
        <path d="M0 55 H460 M0 110 H460 M0 165 H460" stroke="#23332B" strokeWidth="1" />
        <line x1="60" y1="110" x2="400" y2="110" stroke="#C25934" strokeWidth="2" strokeDasharray="5 5" />

        <rect x="20" y="58" width="106" height="104" rx="10" fill="#1E2B24" stroke="#3D594B" strokeWidth="1.5" />
        <text x="73" y="100" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          WHATSAPP
        </text>
        <text x="73" y="122" textAnchor="middle" fill="#FDE68A" fontSize="9.5">
          “SO #408?”
        </text>

        <rect x="166" y="50" width="128" height="120" rx="12" fill="#2C1C16" stroke="#C25934" strokeWidth="1.6" />
        <text x="230" y="98" textAnchor="middle" fill="#F9ECE6" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          ROLE GATE
        </text>
        <text x="230" y="120" textAnchor="middle" fill="#FDE68A" fontSize="9.5">
          Live DB Lookup
        </text>

        <rect x="334" y="54" width="108" height="112" rx="10" fill="#172A21" stroke="#6EE7B7" strokeWidth="1.5" />
        <text x="388" y="100" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          &lt; 2 SEC
        </text>
        <text x="388" y="122" textAnchor="middle" fill="#FFFFFF" fontSize="10">
          Exact Reply
        </text>

        <g data-proj-pkt className="packet-glow">
          <circle cx="60" cy="110" r="10" fill="#C25934" fillOpacity="0.32" />
          <circle cx="60" cy="110" r="4.8" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.4" />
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
        <path d="M0 55 H460 M0 110 H460 M0 165 H460" stroke="#23332B" strokeWidth="1" />
        <line x1="60" y1="110" x2="400" y2="110" stroke="#D97706" strokeWidth="2" strokeDasharray="5 5" />

        <rect x="20" y="56" width="104" height="108" rx="10" fill="#1E2B24" stroke="#3D594B" strokeWidth="1.5" />
        <text x="72" y="102" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          YOUR OPS
        </text>
        <text x="72" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="9.5">
          Exact Rules
        </text>

        <rect x="166" y="48" width="128" height="124" rx="12" fill="#2C1C16" stroke="#C25934" strokeWidth="1.6" />
        <text x="230" y="98" textAnchor="middle" fill="#F9ECE6" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          CUSTOM ENGINE
        </text>
        <text x="230" y="120" textAnchor="middle" fill="#FDE68A" fontSize="9.5">
          Tailored Flow
        </text>

        <rect x="334" y="54" width="108" height="112" rx="10" fill="#172A21" stroke="#6EE7B7" strokeWidth="1.5" />
        <text x="388" y="100" textAnchor="middle" fill="#6EE7B7" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          AUTO FLOW
        </text>
        <text x="388" y="122" textAnchor="middle" fill="#FFFFFF" fontSize="9.5">
          PDF · Mail · Bot
        </text>

        <g data-proj-pkt className="packet-glow">
          <circle cx="60" cy="110" r="10" fill="#D97706" fillOpacity="0.32" />
          <circle cx="60" cy="110" r="4.8" fill="#FDE68A" stroke="#141D18" strokeWidth="1.4" />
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
      <path d="M0 55 H460 M0 110 H460 M0 165 H460" stroke="#23332B" strokeWidth="1" />
      <line x1="60" y1="110" x2="400" y2="110" stroke="#6EE7B7" strokeWidth="2" strokeDasharray="5 5" />

      <rect x="20" y="56" width="104" height="108" rx="10" fill="#1E2B24" stroke="#3D594B" strokeWidth="1.5" />
      <text x="72" y="102" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        ANY SECTOR
      </text>
      <text x="72" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="9.5">
        Web + Portals
      </text>

      <rect x="166" y="48" width="128" height="124" rx="12" fill="#1B5E3C" stroke="#6EE7B7" strokeWidth="1.6" />
      <text x="230" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        CLOUD EDGE
      </text>
      <text x="230" y="120" textAnchor="middle" fill="#FDE68A" fontSize="9.5">
        HTTPS · Auto-Scale
      </text>

      <rect x="334" y="54" width="108" height="112" rx="10" fill="#2A2416" stroke="#D97706" strokeWidth="1.5" />
      <text x="388" y="100" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        &lt; 1.2s LOAD
      </text>
      <text x="388" y="122" textAnchor="middle" fill="#FFFFFF" fontSize="10">
        Lead Sync
      </text>

      <g data-proj-pkt className="packet-glow">
        <circle cx="60" cy="110" r="10" fill="#6EE7B7" fillOpacity="0.3" />
        <circle cx="60" cy="110" r="4.8" fill="#6EE7B7" stroke="#141D18" strokeWidth="1.4" />
      </g>
    </svg>
  );
}

export function HomePage({ showTechnical, onNavigate }: HomePageProps) {
  const [activeChannelIdx, setActiveChannelIdx] = useState(0);
  const consoleRef = useRef<HTMLDivElement>(null);
  const activeChannel = CHANNELS[activeChannelIdx];

  const handleTabPointerMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  useEffect(() => {
    const el = consoleRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, consoleRef);

    return () => ctx.revert();
  }, []);

  return (
    <div>
      {/* Primary Above-the-Fold Interactive Code-Rendered Film ("The Click" Style) */}
      <NhurdelInteractiveFilm onNavigate={onNavigate} />

      {/* Automated Workflow Pipeline Animation */}
      <Scene01Opening showTechnical={showTechnical} presentationMode={false} />

      {/* Clean Visual Switchboard & Live Animated Blueprint Stage */}
      <section
        id="solutions-hub"
        aria-label="Interactive solution switchboard"
        className="border-b border-[#D8CEBC] py-10 sm:py-16"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 xl:pr-44">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141D18]">
              Live system blueprints.
            </h2>
            <span className="tabular-nums-mono text-[11px] text-[#5A6760]">
              Sample data
            </span>
          </div>

          <div
            ref={consoleRef}
            className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12 items-stretch"
          >
            {/* Mobile Horizontal Touch Tabs (Tap switches blueprint without leaving page) */}
            <div
              role="tablist"
              aria-label="Select blueprint module"
              className="flex gap-2 overflow-x-auto pb-1 lg:hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {CHANNELS.map((channel, idx) => {
                const selected = idx === activeChannelIdx;
                return (
                  <button
                    key={channel.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveChannelIdx(idx)}
                    className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#1B5E3C] ${
                      selected
                        ? 'border-[#141D18] bg-[#141D18] text-white shadow-sm'
                        : 'border-[#D8CEBC] bg-white text-[#141D18]'
                    }`}
                  >
                    <span
                      className={`tabular-nums-mono text-[10px] ${
                        selected ? 'text-[#FDE68A]' : 'text-[#C25934]'
                      }`}
                    >
                      {channel.code}
                    </span>
                    <span>{channel.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Left 4 Cols: Compact Tactile Switchboard */}
            <div className="hidden lg:flex flex-col justify-between gap-2.5 lg:col-span-4">
              {CHANNELS.map((channel, idx) => {
                const selected = idx === activeChannelIdx;
                return (
                  <button
                    key={channel.id}
                    type="button"
                    onMouseEnter={() => setActiveChannelIdx(idx)}
                    onFocus={() => setActiveChannelIdx(idx)}
                    onMouseMove={handleTabPointerMove}
                    onClick={() => setActiveChannelIdx(idx)}
                    className={`switchboard-tab group flex min-h-14 items-center justify-between rounded-xl border px-4 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E3C] ${
                      selected
                        ? 'border-[#141D18] bg-[#141D18] text-white shadow-lg'
                        : 'border-[#D8CEBC] bg-white text-[#141D18] hover:border-[#1B5E3C]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`tabular-nums-mono text-xs font-bold ${
                          selected ? 'text-[#FDE68A]' : 'text-[#C25934]'
                        }`}
                      >
                        {channel.code}
                      </span>
                      <span className="font-display text-base font-bold tracking-tight">
                        {channel.title}
                      </span>
                    </div>
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: selected ? '#6EE7B7' : channel.accentHex,
                        opacity: selected ? 1 : 0.35,
                      }}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Dominant Dark Animated Blueprint Stage */}
            <div className="blueprint-stage lg:col-span-8 flex flex-col justify-between rounded-2xl border-2 border-[#141D18] bg-[#141D18] p-4 sm:p-5 text-[#F6F2E8] shadow-xl">
              <span
                aria-hidden="true"
                className="blueprint-corner blueprint-corner-tl top-2 left-2 border-t-2 border-l-2 border-[#FDE68A]/70"
              />
              <span
                aria-hidden="true"
                className="blueprint-corner blueprint-corner-tr top-2 right-2 border-t-2 border-r-2 border-[#FDE68A]/70"
              />
              <span
                aria-hidden="true"
                className="blueprint-corner blueprint-corner-bl bottom-2 left-2 border-b-2 border-l-2 border-[#FDE68A]/70"
              />
              <span
                aria-hidden="true"
                className="blueprint-corner blueprint-corner-br bottom-2 right-2 border-b-2 border-r-2 border-[#FDE68A]/70"
              />

              <div
                key={activeChannel.id}
                className="animate-projector-reveal flex h-full flex-col justify-between gap-4"
              >
                <div className="rounded-xl border border-white/10 bg-[#0F1713] p-2 sm:p-3">
                  <ProjectorBlueprintSvg channelId={activeChannel.id} />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="tabular-nums-mono text-xs font-bold text-[#FDE68A]">
                      {activeChannel.code}
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      {activeChannel.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(activeChannel.id)}
                    className="btn-creative inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-[#C25934] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#A54725] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A]"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Animated Flow Cards */}
      <WorkflowDetailStrip
        sectionLabel="Workflows"
        heading="Automated end to end."
        items={CORE_DATA_PROBLEMS}
      />

      {/* Dynamic 4-Week Fast Delivery Sprint */}
      <Scene10Roadmap showTechnical={showTechnical} presentationMode={false} />

      {/* Discovery Booking Anchor */}
      <div id="book-discovery">
        <Scene11NextStep showTechnical={showTechnical} presentationMode={false} />
      </div>
    </div>
  );
}
