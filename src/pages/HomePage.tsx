import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { type SiteRoute } from '../components/ProposalHeader';
import {
  WorkflowDetailStrip,
  type DataProblemSolutionItem,
} from '../components/WorkflowDetailStrip';
import { DynamicOverviewDashboard } from '../components/DynamicOverviewDashboard';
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
  tag: string;
  title: string;
  subtitle: string;
  accentHex: string;
  ctaLabel: string;
  highlights: string[];
}

const CHANNELS: SwitchboardChannel[] = [
  {
    id: 'erp-wrapper',
    code: 'CH-01',
    tag: 'Manufacturing & Real Estate',
    title: 'ERP Wrapper',
    subtitle:
      'Keep your existing ERP untouched while a local read-only layer tracks Sales Order → Delivery Challan, plot maps, and overdue alerts.',
    accentHex: '#1B5E3C',
    ctaLabel: 'Launch ERP Wrapper Sub-Site',
    highlights: ['SO → Delivery Challan', 'Live Plot Site Map', '100% Local Server'],
  },
  {
    id: 'excel-automation',
    code: 'CH-02',
    tag: 'Google Apps Script & XLSX',
    title: 'Excel & Mail Automation',
    subtitle:
      'Turn scattered daily Excel sheets into locked summary workbooks, PDF briefs, and scheduled 08:30 AM emails with delivery logs.',
    accentHex: '#D97706',
    ctaLabel: 'Launch Excel Automation Sub-Site',
    highlights: ['08:30 AM Auto Mail', 'Formula Protection', 'PDF Briefs + Audit Log'],
  },
  {
    id: 'chatbot',
    code: 'CH-03',
    tag: 'WhatsApp & Web Queries',
    title: 'Operations Chatbot',
    subtitle:
      'Role-authenticated WhatsApp & Web bot answers live challan, stock, or free-plot questions directly from synced data in under 2 seconds.',
    accentHex: '#C25934',
    ctaLabel: 'Launch Chatbot Sub-Site',
    highlights: ['WhatsApp Native', 'Phone Role Gate', 'Zero Hallucination'],
  },
  {
    id: 'web-cloud',
    code: 'CH-04',
    tag: 'All Types of Business',
    title: 'Web Dev & Cloud Hosting',
    subtitle:
      'Custom websites, booking apps, and dealer portals on managed cloud hosting with auto-SSL, edge speed, and instant CRM/Sheet lead sync.',
    accentHex: '#2F7A53',
    ctaLabel: 'Launch Web & Cloud Sub-Site',
    highlights: ['All Business Types', 'Auto-SSL & Scaling', 'Lead Sync Built-In'],
  },
  {
    id: 'custom-automation',
    code: 'CH-05',
    tag: 'Tailored to Your Business',
    title: 'Custom Automation',
    subtitle:
      'We study your unique workflows, approvals, and daily bottlenecks first—then build bespoke automations around your exact business needs.',
    accentHex: '#C25934',
    ctaLabel: 'Launch Custom Automation Sub-Site',
    highlights: ['Built Around Your Rules', 'ERP + Sheet + WhatsApp', 'Live in 4 Weeks'],
  },
];

const CORE_DATA_PROBLEMS: DataProblemSolutionItem[] = [
  {
    number: '01',
    problem: 'Data locked inside legacy ERP screens',
    workflow:
      'Read-only local scraper copies tables into a clean office reporting database every few minutes without touching ERP code.',
    outcome: 'Live management views with zero ERP migration risk',
    accent: 'green',
  },
  {
    number: '02',
    problem: 'Hours lost merging daily Excel sheets',
    workflow:
      'Google Apps Script validates sheets, locks formulas, formats PDF/HTML briefs, and mails directors and accounts on schedule.',
    outcome: '08:30 AM inbox-ready summary without manual copy-paste',
    accent: 'amber',
  },
  {
    number: '03',
    problem: 'Teams waiting on back-office for status checks',
    workflow:
      'Role-authenticated WhatsApp & Web chatbot runs deterministic lookups directly against synced ERP and Excel records.',
    outcome: 'Verified stock, challan, or plot answers in under 2 seconds',
    accent: 'terracotta',
  },
  {
    number: '04',
    problem: 'Slow websites & disconnected business enquiries',
    workflow:
      'Custom responsive web apps hosted on managed auto-scaling cloud with SSL and instant form-to-Sheet / WhatsApp routing.',
    outcome: 'Fast always-on cloud presence built for any business type',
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
        aria-label="Live blueprint of ERP Wrapper powering Manufacturing and Real Estate"
        className="h-auto w-full"
      >
        <path d="M0 55 H460 M0 110 H460 M0 165 H460" stroke="#23332B" strokeWidth="1" />
        <path d="M115 0 V220 M230 0 V220 M345 0 V220" stroke="#23332B" strokeWidth="1" />

        <line x1="60" y1="110" x2="400" y2="110" stroke="#2F7A53" strokeWidth="2" strokeDasharray="5 5" />

        <rect x="20" y="64" width="96" height="92" rx="10" fill="#1E2B24" stroke="#3D594B" strokeWidth="1.5" />
        <text x="68" y="98" textAnchor="middle" fill="#F6F2E8" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          LOCAL ERP
        </text>
        <text x="68" y="118" textAnchor="middle" fill="#8FB39F" fontSize="9">
          Read-Only
        </text>
        <text x="68" y="134" textAnchor="middle" fill="#FDE68A" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
          Untouched
        </text>

        <rect x="166" y="54" width="124" height="112" rx="12" fill="#1B5E3C" stroke="#6EE7B7" strokeWidth="1.6" />
        <text x="228" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          NHURDEL
        </text>
        <text x="228" y="112" textAnchor="middle" fill="#E8F1EC" fontSize="10">
          Sync + Clean DB
        </text>
        <text x="228" y="134" textAnchor="middle" fill="#FDE68A" fontSize="9" fontFamily="IBM Plex Mono, monospace">
          OFFICE SERVER
        </text>

        <rect x="334" y="34" width="108" height="66" rx="10" fill="#2A2416" stroke="#D97706" strokeWidth="1.5" />
        <text x="388" y="62" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          SO → CHALLAN
        </text>
        <text x="388" y="80" textAnchor="middle" fill="#D8CEBC" fontSize="9">
          Manufacturing
        </text>

        <rect x="334" y="120" width="108" height="66" rx="10" fill="#172A21" stroke="#6EE7B7" strokeWidth="1.5" />
        <text x="388" y="148" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          PLOT + DUES
        </text>
        <text x="388" y="166" textAnchor="middle" fill="#D8CEBC" fontSize="9">
          Real Estate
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
        aria-label="Live blueprint of Excel and Google Apps Script Mail Automation"
        className="h-auto w-full"
      >
        <path d="M0 55 H460 M0 110 H460 M0 165 H460" stroke="#23332B" strokeWidth="1" />
        <line x1="60" y1="110" x2="400" y2="110" stroke="#D97706" strokeWidth="2" strokeDasharray="5 5" />

        <rect x="20" y="58" width="104" height="104" rx="10" fill="#172A21" stroke="#2F7A53" strokeWidth="1.5" />
        <text x="72" y="96" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          XLSX / SHEETS
        </text>
        <text x="72" y="116" textAnchor="middle" fill="#B8D4C5" fontSize="9">
          Multi-tab input
        </text>
        <text x="72" y="136" textAnchor="middle" fill="#FDE68A" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
          Formula Lock
        </text>

        <rect x="166" y="50" width="128" height="120" rx="12" fill="#2A2416" stroke="#D97706" strokeWidth="1.6" />
        <text x="230" y="88" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          APPS SCRIPT
        </text>
        <text x="230" y="110" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">
          08:30 AM Trigger
        </text>
        <text x="230" y="132" textAnchor="middle" fill="#E5D5B5" fontSize="9">
          Auto PDF + HTML
        </text>
        <text x="230" y="150" textAnchor="middle" fill="#6EE7B7" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
          AUDIT LOGGED
        </text>

        <rect x="334" y="54" width="108" height="112" rx="10" fill="#2C1C16" stroke="#C25934" strokeWidth="1.5" />
        <path d="M350 74 L388 98 L426 74" stroke="#C25934" strokeWidth="2" />
        <text x="388" y="122" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
          AUTO MAIL
        </text>
        <text x="388" y="140" textAnchor="middle" fill="#E8C7BA" fontSize="9">
          Director · Clients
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
        aria-label="Live blueprint of Role-Checked Operations Chatbot"
        className="h-auto w-full"
      >
        <path d="M0 55 H460 M0 110 H460 M0 165 H460" stroke="#23332B" strokeWidth="1" />
        <line x1="60" y1="110" x2="400" y2="110" stroke="#C25934" strokeWidth="2" strokeDasharray="5 5" />

        <rect x="20" y="58" width="106" height="104" rx="10" fill="#1E2B24" stroke="#3D594B" strokeWidth="1.5" />
        <text x="73" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          WHATSAPP
        </text>
        <text x="73" y="115" textAnchor="middle" fill="#FDE68A" fontSize="9.5">
          “SO #408?”
        </text>
        <text x="73" y="135" textAnchor="middle" fill="#8FB39F" fontSize="8.5">
          “Free plots?”
        </text>

        <rect x="166" y="50" width="128" height="120" rx="12" fill="#2C1C16" stroke="#C25934" strokeWidth="1.6" />
        <text x="230" y="90" textAnchor="middle" fill="#F9ECE6" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          ROLE GATE
        </text>
        <text x="230" y="112" textAnchor="middle" fill="#FDE68A" fontSize="9.5">
          Phone Whitelist
        </text>
        <text x="230" y="134" textAnchor="middle" fill="#E8C7BA" fontSize="9">
          Read-Only DB Lookup
        </text>

        <rect x="334" y="54" width="108" height="112" rx="10" fill="#172A21" stroke="#6EE7B7" strokeWidth="1.5" />
        <text x="388" y="92" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          &lt; 2 SEC
        </text>
        <text x="388" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="10">
          Verified Reply
        </text>
        <text x="388" y="134" textAnchor="middle" fill="#B8D4C5" fontSize="8.5">
          Cited Record ID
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
        aria-label="Live blueprint of Custom Automation engineered around your business workflows"
        className="h-auto w-full"
      >
        <path d="M0 55 H460 M0 110 H460 M0 165 H460" stroke="#23332B" strokeWidth="1" />
        <line x1="60" y1="110" x2="400" y2="110" stroke="#D97706" strokeWidth="2" strokeDasharray="5 5" />

        <rect x="20" y="56" width="104" height="108" rx="10" fill="#1E2B24" stroke="#3D594B" strokeWidth="1.5" />
        <text x="72" y="92" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          YOUR OPS
        </text>
        <text x="72" y="113" textAnchor="middle" fill="#FFFFFF" fontSize="9.5">
          Exact Rules
        </text>
        <text x="72" y="131" textAnchor="middle" fill="#8FB39F" fontSize="9">
          Any Workflow
        </text>

        <rect x="166" y="48" width="128" height="124" rx="12" fill="#2C1C16" stroke="#C25934" strokeWidth="1.6" />
        <text x="230" y="86" textAnchor="middle" fill="#F9ECE6" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          CUSTOM ENGINE
        </text>
        <text x="230" y="108" textAnchor="middle" fill="#FDE68A" fontSize="9.5">
          Study → Design
        </text>
        <text x="230" y="130" textAnchor="middle" fill="#E8C7BA" fontSize="9">
          Tailored Scripts &amp; UI
        </text>

        <rect x="334" y="54" width="108" height="112" rx="10" fill="#172A21" stroke="#6EE7B7" strokeWidth="1.5" />
        <text x="388" y="92" textAnchor="middle" fill="#6EE7B7" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          AUTO FLOW
        </text>
        <text x="388" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="9.5">
          PDF · Mail · Bot
        </text>
        <text x="388" y="134" textAnchor="middle" fill="#B8D4C5" fontSize="8.5">
          4-Week Delivery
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
      aria-label="Live blueprint of Web Development and Managed Cloud Hosting"
      className="h-auto w-full"
    >
      <path d="M0 55 H460 M0 110 H460 M0 165 H460" stroke="#23332B" strokeWidth="1" />
      <line x1="60" y1="110" x2="400" y2="110" stroke="#6EE7B7" strokeWidth="2" strokeDasharray="5 5" />

      <rect x="20" y="56" width="104" height="108" rx="10" fill="#1E2B24" stroke="#3D594B" strokeWidth="1.5" />
      <text x="72" y="92" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        ANY SECTOR
      </text>
      <text x="72" y="113" textAnchor="middle" fill="#FFFFFF" fontSize="9.5">
        Retail · Clinic
      </text>
      <text x="72" y="131" textAnchor="middle" fill="#8FB39F" fontSize="9.5">
        B2B · Services
      </text>

      <rect x="166" y="48" width="128" height="124" rx="12" fill="#1B5E3C" stroke="#6EE7B7" strokeWidth="1.6" />
      <text x="230" y="86" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        CLOUD EDGE
      </text>
      <text x="230" y="108" textAnchor="middle" fill="#FDE68A" fontSize="9.5">
        HTTPS · Auto-Scale
      </text>
      <text x="230" y="130" textAnchor="middle" fill="#E8F1EC" fontSize="9">
        CI/CD + Daily Backup
      </text>

      <rect x="334" y="54" width="108" height="112" rx="10" fill="#2A2416" stroke="#D97706" strokeWidth="1.5" />
      <text x="388" y="92" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        &lt; 1.2s LOAD
      </text>
      <text x="388" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="10">
        Web + Portals
      </text>
      <text x="388" y="134" textAnchor="middle" fill="#D8CEBC" fontSize="8.5">
        Leads → Sheet/CRM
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
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, consoleRef);

    return () => ctx.revert();
  }, []);

  return (
    <div>
      {/* Primary Above-the-Fold Dynamic Explanatory Main Dashboard */}
      <DynamicOverviewDashboard onNavigate={onNavigate} />

      {/* Automated Workflow Pipeline: Server scrape -> Clean DB -> Live Dashboards & Alerts */}
      <Scene01Opening showTechnical={showTechnical} presentationMode={false} />

      {/* Signature Unique UI: Asymmetric Interactive Switchboard & Blueprint Projector */}
      <section
        id="solutions-hub"
        aria-label="Interactive solution switchboard"
        className="border-b border-[#D8CEBC] py-16 sm:py-22"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 xl:pr-44">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="tabular-nums-mono text-xs font-bold uppercase tracking-widest text-[#C25934]">
                Interactive Switchboard · 05 Modules
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141D18]">
                Hover a channel to project its live system.
              </h2>
            </div>
            <span className="tabular-nums-mono text-xs text-[#5A6760]">
              Sample data · Click to open full sub-site
            </span>
          </div>

          <div
            ref={consoleRef}
            className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch"
          >
            {/* Left 5 Cols: Tactile Hardware-Style Channel Switchboard */}
            <div className="flex flex-col gap-3 lg:col-span-5">
              {CHANNELS.map((channel, idx) => {
                const selected = idx === activeChannelIdx;
                return (
                  <button
                    key={channel.id}
                    type="button"
                    onMouseEnter={() => setActiveChannelIdx(idx)}
                    onFocus={() => setActiveChannelIdx(idx)}
                    onMouseMove={handleTabPointerMove}
                    onClick={() => onNavigate(channel.id)}
                    className={`switchboard-tab group flex flex-col justify-between rounded-2xl border p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E3C] ${
                      selected
                        ? 'border-[#141D18] bg-[#141D18] text-white shadow-xl'
                        : 'border-[#D8CEBC] bg-white text-[#141D18] hover:border-[#1B5E3C]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`tabular-nums-mono text-[11px] font-bold tracking-wider ${
                          selected ? 'text-[#FDE68A]' : 'text-[#C25934]'
                        }`}
                      >
                        {channel.code} · {channel.tag}
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          selected ? 'text-[#6EE7B7]' : 'text-[#8C968F]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="mt-2 flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-lg font-bold tracking-tight">
                        {channel.title}
                      </h3>
                      <span
                        className={`tabular-nums-mono text-[10px] uppercase tracking-wider ${
                          selected ? 'text-[#B8D4C5]' : 'text-[#6B766F]'
                        }`}
                      >
                        {selected ? 'Projected' : 'Inspect'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right 7 Cols: Machined Dark Forest-Ink Blueprint Projector */}
            <div className="blueprint-stage lg:col-span-7 flex flex-col justify-between rounded-2xl border-2 border-[#141D18] bg-[#141D18] p-5 sm:p-6 text-[#F6F2E8] shadow-2xl">
              <span
                aria-hidden="true"
                className="blueprint-corner blueprint-corner-tl top-2.5 left-2.5 border-t-2 border-l-2 border-[#FDE68A]/70"
              />
              <span
                aria-hidden="true"
                className="blueprint-corner blueprint-corner-tr top-2.5 right-2.5 border-t-2 border-r-2 border-[#FDE68A]/70"
              />
              <span
                aria-hidden="true"
                className="blueprint-corner blueprint-corner-bl bottom-2.5 left-2.5 border-b-2 border-l-2 border-[#FDE68A]/70"
              />
              <span
                aria-hidden="true"
                className="blueprint-corner blueprint-corner-br bottom-2.5 right-2.5 border-b-2 border-r-2 border-[#FDE68A]/70"
              />

              <div key={activeChannel.id} className="animate-projector-reveal flex h-full flex-col justify-between gap-5">
                {/* Projector Top Status Rail */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <span className="tabular-nums-mono text-xs font-bold text-[#FDE68A]">
                    {activeChannel.code} · LIVE PROJECTION
                  </span>
                  <span className="tabular-nums-mono text-[11px] text-[#8FB39F]">
                    4-Week Delivery · Sample data
                  </span>
                </div>

                {/* Live Animated SVG Schematic for Active Channel */}
                <div className="rounded-xl border border-white/10 bg-[#0F1713] p-2.5">
                  <ProjectorBlueprintSvg channelId={activeChannel.id} />
                </div>

                {/* Channel Details & Direct Sub-Site Launch */}
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {activeChannel.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#C7D6CE]">
                    {activeChannel.subtitle}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {activeChannel.highlights.map((item) => (
                      <span
                        key={item}
                        className="tabular-nums-mono rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-[#E8F1EC]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(activeChannel.id)}
                    className="btn-creative mt-5 inline-flex min-h-11 w-full items-center justify-between rounded-xl bg-[#C25934] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#A54725] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A]"
                  >
                    <span>{activeChannel.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Problem-Solution Ledger */}
      <WorkflowDetailStrip
        sectionLabel="How We Solve Data Problems"
        heading="From scattered files to one reliable workflow."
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
