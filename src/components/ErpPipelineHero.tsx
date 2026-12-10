import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { type SiteRoute } from './ProposalHeader';

interface ErpPipelineHeroProps {
  onNavigate: (route: SiteRoute) => void;
}

type StageKey = 's1' | 's2' | 's3' | 's4a' | 's4b';

interface IndustryPreset {
  id: 'property' | 'manufacturing' | 'excel' | 'chatbot';
  label: string;
  route: Exclude<SiteRoute, 'home'>;
  stageNotes: Record<StageKey, { badge: string; detail: string }>;
}

const INDUSTRY_PRESETS: IndustryPreset[] = [
  {
    id: 'property',
    label: 'Property & Building Seller',
    route: 'erp-wrapper',
    stageNotes: {
      s1: { badge: 'ERP Units & Vouchers', detail: 'Reads Wing/Flat master, rate cards & buyer receipts — 0% ERP code changed.' },
      s2: { badge: 'Python 5-Min Sync', detail: 'Scheduled scraper extracts unit holds, slab milestones & payment ledgers safely.' },
      s3: { badge: 'PostgreSQL Warehouse', detail: 'Stores clean tower stack state (Free / 48h Hold / Booked / Registered) & ageing.' },
      s4a: { badge: 'Live Tower & Plot BI', detail: 'Metabase / Power BI dashboards for live flat availability, sales funnel & collections.' },
      s4b: { badge: 'Auto Demand & Alerts', detail: 'Auto-sends Cost Sheet PDFs, 5th Slab Demand Letters & overdue WhatsApp/Email alerts.' },
    },
  },
  {
    id: 'manufacturing',
    label: 'Manufacturing (SO → Challan)',
    route: 'erp-wrapper',
    stageNotes: {
      s1: { badge: 'Tally / Legacy ERP', detail: 'Reads Sales Orders, BOM raw material stock, QC registers & dispatch challans.' },
      s2: { badge: 'Python ETL Scheduler', detail: 'Normalizes shop-floor batches, machine downtime & bin stock every few minutes.' },
      s3: { badge: 'PostgreSQL Warehouse', detail: 'Links SO #408 → Raw Stock → Press #2 → QC 96.6% → DC #194 in one clean schema.' },
      s4a: { badge: 'Shop-Floor BI Views', detail: 'Live Metabase / Power BI views for pending dispatches, rejection % & throughput.' },
      s4b: { badge: 'Low-Stock & Dispatch', detail: 'Instant Email, WhatsApp, Slack & SMS alerts when CRCA stock drops below reorder level.' },
    },
  },
  {
    id: 'excel',
    label: 'Excel & 08:30 AM Mail',
    route: 'excel-automation',
    stageNotes: {
      s1: { badge: 'Multi-Tab Workbooks', detail: 'Connects scattered daily office Excel sheets and ERP CSV exports without manual edits.' },
      s2: { badge: 'Python + Apps Script', detail: 'Validates formulas, cleans duplicates & builds locked summary tables at 08:29 AM.' },
      s3: { badge: 'PostgreSQL History', detail: 'Archives daily snapshots so directors compare week-over-week trends with zero data loss.' },
      s4a: { badge: 'Executive Summary BI', detail: 'Auto-refreshed KPI charts & branded PDF briefs ready before morning standup.' },
      s4b: { badge: '08:30 AM Auto Mail', detail: 'Scheduled Email & WhatsApp delivery to Directors, Accounts & Dispatch with audit log.' },
    },
  },
  {
    id: 'chatbot',
    label: 'WhatsApp & Alert Bot',
    route: 'chatbot',
    stageNotes: {
      s1: { badge: 'In-House ERP Portal', detail: 'Keeps core ERP private inside your office LAN while exposing verified read-only facts.' },
      s2: { badge: 'Python Sync Worker', detail: 'Continuously mirrors order status, free flats, stock bins & overdue dues.' },
      s3: { badge: 'PostgreSQL Lookup DB', detail: 'Indexed read-only queries return exact cited records in under 1.2 seconds.' },
      s4a: { badge: 'Audit & Usage BI', detail: 'Track resolved alerts, team query volume & overdue closure speed in real time.' },
      s4b: { badge: 'WhatsApp · Email · SMS', detail: 'Role-authenticated bot answers “Flat 402 due?” or “SO #408?” with zero guessing.' },
    },
  },
];

const STAGE_ORDER: StageKey[] = ['s1', 's2', 's3', 's4a', 's4b'];

function Stage1Icon() {
  return (
    <svg viewBox="0 0 140 72" fill="none" aria-hidden="true" className="mx-auto h-14 sm:h-16 w-auto">
      {/* Server Rack Stack */}
      <g transform="translate(8, 8)">
        <rect x="0" y="0" width="52" height="14" rx="3" fill="#23415F" stroke="#0F172A" strokeWidth="1.8" />
        <path d="M7 4 V10 M11 4 V10 M15 4 V10 M19 4 V10 M23 4 V10" stroke="#93C5FD" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="38" cy="7" r="2" fill="#38BDF8" />
        <circle cx="45" cy="7" r="2" fill="#22C55E" />

        <rect x="0" y="18" width="52" height="14" rx="3" fill="#23415F" stroke="#0F172A" strokeWidth="1.8" />
        <path d="M7 22 V28 M11 22 V28 M15 22 V28 M19 22 V28 M23 22 V28" stroke="#93C5FD" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="38" cy="25" r="2" fill="#38BDF8" />
        <circle cx="45" cy="25" r="2" fill="#22C55E" />

        <rect x="0" y="36" width="52" height="14" rx="3" fill="#23415F" stroke="#0F172A" strokeWidth="1.8" />
        <path d="M7 40 V46 M11 40 V46 M15 40 V46 M19 40 V46 M23 40 V46" stroke="#93C5FD" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="38" cy="43" r="2" fill="#38BDF8" />
        <circle cx="45" cy="43" r="2" fill="#22C55E" />

        <line x1="26" y1="50" x2="26" y2="58" stroke="#0F172A" strokeWidth="1.8" />
        <line x1="6" y1="58" x2="46" y2="58" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="26" cy="58" r="3.5" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.5" />
      </g>

      {/* Web Portal Window */}
      <g transform="translate(72, 10)">
        <rect x="0" y="0" width="60" height="52" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
        <rect x="0" y="0" width="60" height="11" rx="3" fill="#2563EB" stroke="#0F172A" strokeWidth="1.6" />
        <circle cx="7" cy="5.5" r="1.4" fill="#FFFFFF" />
        <circle cx="12" cy="5.5" r="1.4" fill="#FFFFFF" />
        <circle cx="17" cy="5.5" r="1.4" fill="#FFFFFF" />
        <rect x="6" y="16" width="48" height="14" rx="2" fill="#E0F2FE" stroke="#0F172A" strokeWidth="1.2" />
        <line x1="6" y1="16" x2="54" y2="30" stroke="#94A3B8" strokeWidth="1" />
        <line x1="54" y1="16" x2="6" y2="30" stroke="#94A3B8" strokeWidth="1" />
        <rect x="6" y="34" width="14" height="12" rx="1.5" fill="#BFDBFE" stroke="#0F172A" strokeWidth="1.2" />
        <rect x="23" y="34" width="14" height="12" rx="1.5" fill="#BFDBFE" stroke="#0F172A" strokeWidth="1.2" />
        <rect x="40" y="34" width="14" height="12" rx="1.5" fill="#BFDBFE" stroke="#0F172A" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

function Stage2Icon() {
  return (
    <svg viewBox="0 0 144 72" fill="none" aria-hidden="true" className="mx-auto h-14 sm:h-16 w-auto">
      {/* Python-inspired interlocking duo emblem */}
      <g transform="translate(8, 12)">
        <path
          d="M18 4 C10 4 10 10 10 14 V18 H24 V21 H8 C4 21 2 24 2 30 C2 36 4 39 8 39 H12 V33 C12 29 15 26 20 26 H30 C33 26 36 23 36 20 V10 C36 6 32 4 24 4 H18 Z"
          fill="#2563EB"
          stroke="#0F172A"
          strokeWidth="1.5"
        />
        <circle cx="16" cy="10" r="2" fill="#FFFFFF" />
        <path
          d="M26 48 C34 48 34 42 34 38 V34 H20 V31 H36 C40 31 42 28 42 22 C42 16 40 13 36 13 H32 V19 C32 23 29 26 24 26 H14 C11 26 8 29 8 32 V42 C8 46 12 48 20 48 H26 Z"
          fill="#1E3A5F"
          stroke="#0F172A"
          strokeWidth="1.5"
        />
        <circle cx="28" cy="42" r="2" fill="#38BDF8" />
      </g>

      {/* Animated Rotating Gears */}
      <g transform="translate(66, 40)">
        <g data-arch-spin>
          <circle r="11" fill="#3B82F6" stroke="#0F172A" strokeWidth="1.8" strokeDasharray="4 2.5" />
          <circle r="4.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
        </g>
      </g>
      <g transform="translate(76, 22)">
        <g data-arch-spin-rev>
          <circle r="7.5" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.6" strokeDasharray="3 2" />
          <circle r="3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.3" />
        </g>
      </g>

      {/* Code Window + Scheduler Clock */}
      <g transform="translate(90, 12)">
        <rect x="0" y="0" width="42" height="36" rx="4" fill="#1E3A5F" stroke="#0F172A" strokeWidth="1.8" />
        <rect x="0" y="0" width="42" height="9" rx="3" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.5" />
        <text x="21" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          &lt;/&gt;
        </text>
        <circle cx="36" cy="38" r="11" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />
        <path d="M36 32 V38 L40 41" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

function Stage3Icon() {
  return (
    <svg viewBox="0 0 132 72" fill="none" aria-hidden="true" className="mx-auto h-14 sm:h-16 w-auto">
      {/* Analytics DB Cylinder */}
      <g transform="translate(14, 10)">
        <path d="M4 12 V46 C4 51 15 55 26 55 C37 55 48 51 48 46 V12" fill="#1E3A5F" stroke="#0F172A" strokeWidth="1.8" />
        <ellipse cx="26" cy="12" rx="22" ry="7.5" fill="#3B82F6" stroke="#0F172A" strokeWidth="1.8" />
        <path d="M4 25 C4 30 15 34 26 34 C37 34 48 30 48 25" stroke="#38BDF8" strokeWidth="2.2" />
        <path d="M4 37 C4 42 15 46 26 46 C37 46 48 42 48 37" stroke="#38BDF8" strokeWidth="2.2" />
        <circle cx="40" cy="20" r="2" fill="#7DD3FC" />
        <circle cx="40" cy="32" r="2" fill="#7DD3FC" />
        <circle cx="40" cy="44" r="2" fill="#7DD3FC" />
      </g>

      {/* PostgreSQL Stylized Emblem */}
      <g transform="translate(72, 10)">
        <path
          d="M24 6 C11 6 4 14 6 26 C7 33 12 36 16 38 C16 44 19 52 24 52 C29 52 31 46 31 40 C36 40 43 35 45 26 C47 14 38 6 24 6 Z"
          fill="#2563EB"
          stroke="#0F172A"
          strokeWidth="1.8"
        />
        <path d="M12 18 C8 22 9 30 15 32" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        <path d="M36 18 C40 22 39 30 33 32" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        <circle cx="20" cy="22" r="2" fill="#FFFFFF" />
        <circle cx="28" cy="22" r="2" fill="#FFFFFF" />
        <path d="M24 27 V44 C24 47 27 47 28 44" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function Stage4AIcon() {
  return (
    <svg viewBox="0 0 132 72" fill="none" aria-hidden="true" className="mx-auto h-14 sm:h-16 w-auto">
      <rect x="8" y="6" width="116" height="60" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
      <rect x="8" y="6" width="116" height="11" rx="5" fill="#2563EB" stroke="#0F172A" strokeWidth="1.6" />
      <circle cx="106" cy="11.5" r="1.4" fill="#FFFFFF" />
      <circle cx="112" cy="11.5" r="1.4" fill="#FFFFFF" />
      <circle cx="118" cy="11.5" r="1.4" fill="#FFFFFF" />
      {/* Mini Sidebar */}
      <rect x="8" y="17" width="14" height="49" fill="#1E3A5F" />
      <circle cx="15" cy="26" r="2" fill="#38BDF8" />
      <circle cx="15" cy="35" r="2" fill="#93C5FD" />
      <circle cx="15" cy="44" r="2" fill="#93C5FD" />
      {/* Animated Rising Bars */}
      <rect data-arch-bar x="29" y="30" width="6" height="14" rx="1" fill="#3B82F6" />
      <rect data-arch-bar x="38" y="25" width="6" height="19" rx="1" fill="#1E3A5F" />
      <rect data-arch-bar x="47" y="28" width="6" height="16" rx="1" fill="#38BDF8" />
      <rect data-arch-bar x="56" y="21" width="6" height="23" rx="1" fill="#2563EB" />
      <rect data-arch-bar x="65" y="26" width="6" height="18" rx="1" fill="#0EA5E9" />
      {/* Mini Line Trend */}
      <path d="M29 59 L40 52 L50 56 L62 49 L73 53" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="40" cy="52" r="2" fill="#0F172A" />
      <circle cx="62" cy="49" r="2" fill="#0F172A" />
      {/* Pie Charts */}
      <circle cx="99" cy="31" r="11" fill="#3B82F6" stroke="#0F172A" strokeWidth="1.5" />
      <path d="M99 31 L99 20 A11 11 0 0 1 110 31 Z" fill="#7DD3FC" stroke="#0F172A" strokeWidth="1.2" />
      <circle cx="99" cy="54" r="9" fill="#1E3A5F" stroke="#0F172A" strokeWidth="1.5" />
      <path d="M99 54 L99 45 A9 9 0 0 1 108 54 Z" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.2" />
    </svg>
  );
}

function Stage4BIcon() {
  return (
    <svg viewBox="0 0 144 64" fill="none" aria-hidden="true" className="mx-auto h-12 sm:h-14 w-auto">
      {/* Email Envelope */}
      <g transform="translate(8, 16)">
        <rect width="38" height="28" rx="3" fill="#2563EB" stroke="#0F172A" strokeWidth="1.8" />
        <path d="M2 3 L19 16 L36 3" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Chat / Slack / WhatsApp Bubbles */}
      <g transform="translate(56, 12)">
        <rect x="0" y="0" width="28" height="20" rx="4" fill="#3B82F6" stroke="#0F172A" strokeWidth="1.8" />
        <path d="M6 20 L6 26 L13 20" fill="#3B82F6" stroke="#0F172A" strokeWidth="1.6" strokeLinejoin="round" />
        <line x1="6" y1="8" x2="22" y2="8" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="6" y1="13" x2="17" y2="13" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />

        <rect x="16" y="14" width="24" height="18" rx="4" fill="#1E3A5F" stroke="#0F172A" strokeWidth="1.8" />
        <path d="M34 32 L34 37 L28 32" fill="#1E3A5F" stroke="#0F172A" strokeWidth="1.6" strokeLinejoin="round" />
      </g>
      {/* Mobile SMS / WhatsApp Phone */}
      <g transform="translate(108, 8)">
        <rect width="26" height="44" rx="4" fill="#1E3A5F" stroke="#0F172A" strokeWidth="1.8" />
        <rect x="3" y="6" width="20" height="30" rx="1.5" fill="#3B82F6" />
        <circle cx="13" cy="40" r="1.5" fill="#93C5FD" />
      </g>
    </svg>
  );
}

function HorizontalFlowArrow({ active }: { active: boolean }) {
  return (
    <div className="hidden lg:flex items-center justify-center px-1" aria-hidden="true">
      <svg viewBox="0 0 44 24" fill="none" className="h-6 w-11 overflow-visible">
        <line
          x1="2"
          y1="12"
          x2="38"
          y2="12"
          stroke={active ? '#2563EB' : '#1E293B'}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M32 6 L40 12 L32 18"
          stroke={active ? '#2563EB' : '#1E293B'}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          data-arch-pkt
          cx="4"
          cy="12"
          r="3.8"
          fill="#2563EB"
          className="packet-glow"
        />
      </svg>
    </div>
  );
}

function VerticalFlowArrow() {
  return (
    <div className="flex justify-center py-1 lg:hidden" aria-hidden="true">
      <ArrowDown className="h-5 w-5 text-[#2563EB]" />
    </div>
  );
}

export function ErpPipelineHero({ onNavigate }: ErpPipelineHeroProps) {
  const [presetIdx, setPresetIdx] = useState(0);
  const [activeStage, setActiveStage] = useState<StageKey>('s1');
  const [autoPlay, setAutoPlay] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  const preset = INDUSTRY_PRESETS[presetIdx];
  const activeNote = preset.stageNotes[activeStage];

  useEffect(() => {
    if (!autoPlay || prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      setActiveStage((curr) => {
        const nextIdx = (STAGE_ORDER.indexOf(curr) + 1) % STAGE_ORDER.length;
        return STAGE_ORDER[nextIdx];
      });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const pkts = root.querySelectorAll('[data-arch-pkt]');
      pkts.forEach((p, idx) => {
        gsap.fromTo(
          p,
          { x: 0, opacity: 0.2 },
          {
            x: 32,
            opacity: 1,
            duration: 1.35,
            delay: idx * 0.35,
            repeat: -1,
            repeatDelay: 0.25,
            ease: 'power1.inOut',
          }
        );
      });

      const spin = root.querySelectorAll('[data-arch-spin]');
      if (spin.length) {
        gsap.to(spin, {
          rotation: 360,
          duration: 6,
          repeat: -1,
          ease: 'none',
          transformOrigin: 'center center',
        });
      }

      const spinRev = root.querySelectorAll('[data-arch-spin-rev]');
      if (spinRev.length) {
        gsap.to(spinRev, {
          rotation: -360,
          duration: 4.5,
          repeat: -1,
          ease: 'none',
          transformOrigin: 'center center',
        });
      }

      const bars = root.querySelectorAll('[data-arch-bar]');
      if (bars.length) {
        gsap.fromTo(
          bars,
          { scaleY: 0.45, transformOrigin: 'bottom center' },
          {
            scaleY: 1,
            duration: 0.9,
            stagger: 0.1,
            repeat: -1,
            yoyo: true,
            repeatDelay: 1.5,
            ease: 'power2.inOut',
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const selectStage = (key: StageKey) => {
    setAutoPlay(false);
    setActiveStage(key);
  };

  const cardClass = (key: StageKey) =>
    `group relative flex w-full flex-col items-center justify-between rounded-2xl border bg-white p-4 sm:p-5 text-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
      activeStage === key
        ? 'border-[#2563EB] ring-2 ring-[#2563EB]/20 shadow-[0_14px_30px_-14px_rgba(37,99,235,0.35)] -translate-y-0.5'
        : 'border-slate-300/90 shadow-xs hover:border-[#2563EB]/60 hover:shadow-md'
    }`;

  return (
    <section
      id="architecture-flow"
      aria-label="4-Stage ERP Automation Architecture"
      className="border-b border-slate-200 py-6 sm:py-10 lg:py-12"
    >
      <div ref={rootRef} className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clean Header + Industry Switcher */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="tabular-nums-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Nhurdel Read-Only ERP Architecture · 4 Stages
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A]">
              From In-House ERP to Live Dashboards &amp; Alerts.
            </h1>
          </div>

          {/* Interactive Workflow Mode Tabs */}
          <div className="flex items-center gap-1.5 min-w-0">
            <div
              role="tablist"
              aria-label="Choose business workflow"
              className="no-scrollbar flex flex-1 items-center gap-1.5 overflow-x-auto pb-0.5 lg:flex-none"
            >
              {INDUSTRY_PRESETS.map((item, idx) => {
                const active = idx === presetIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPresetIdx(idx)}
                    className={`min-h-10 shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'border-[#0F172A] bg-[#0F172A] text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              aria-label={autoPlay ? 'Pause stage highlight' : 'Play stage highlight'}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F172A] hover:bg-slate-50"
            >
              {autoPlay ? (
                <Pause className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* EXACT 4-STAGE ARCHITECTURE DIAGRAM CANVAS (Interactive + Animated) */}
        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 lg:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            {/* STAGE 1 */}
            <button
              type="button"
              onClick={() => selectStage('s1')}
              className={`${cardClass('s1')} lg:w-[21%] lg:min-h-[250px]`}
            >
              <span className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-wide text-[#0F172A] leading-snug">
                Stage 1:
                <br />
                In-House ERP Server
              </span>
              <div className="my-3 w-full">
                <Stage1Icon />
              </div>
              <span className="text-xs font-medium text-slate-600">
                (Database and Web Portal)
              </span>
            </button>

            <HorizontalFlowArrow active={activeStage === 's1' || activeStage === 's2'} />
            <VerticalFlowArrow />

            {/* STAGE 2 */}
            <button
              type="button"
              onClick={() => selectStage('s2')}
              className={`${cardClass('s2')} lg:w-[21%] lg:min-h-[250px]`}
            >
              <span className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-wide text-[#0F172A] leading-snug">
                Stage 2:
                <br />
                Extraction &amp; ETL Engine
              </span>
              <div className="my-3 w-full">
                <Stage2Icon />
              </div>
              <span className="text-xs font-medium text-slate-600">
                (Python Scraper &amp; Scheduler)
              </span>
            </button>

            <HorizontalFlowArrow active={activeStage === 's2' || activeStage === 's3'} />
            <VerticalFlowArrow />

            {/* STAGE 3 */}
            <button
              type="button"
              onClick={() => selectStage('s3')}
              className={`${cardClass('s3')} lg:w-[21%] lg:min-h-[250px]`}
            >
              <span className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-wide text-[#0F172A] leading-snug">
                Stage 3:
                <br />
                Analytics Data Warehouse
              </span>
              <div className="my-3 w-full">
                <Stage3Icon />
              </div>
              <span className="text-xs font-medium text-slate-600">
                (PostgreSQL)
              </span>
            </button>

            {/* Desktop Branching Split Connector (Stage 3 -> Stage 4A & Stage 4B) */}
            <div className="hidden lg:flex items-center justify-center px-1" aria-hidden="true">
              <svg viewBox="0 0 56 260" fill="none" className="h-[250px] w-14">
                <path
                  d="M2 130 H24 V38 H48"
                  stroke={activeStage === 's4a' ? '#2563EB' : '#1E293B'}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M42 32 L50 38 L42 44"
                  stroke={activeStage === 's4a' ? '#2563EB' : '#1E293B'}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M24 130 V222 H48"
                  stroke={activeStage === 's4b' ? '#2563EB' : '#1E293B'}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M42 216 L50 222 L42 228"
                  stroke={activeStage === 's4b' ? '#2563EB' : '#1E293B'}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <VerticalFlowArrow />

            {/* STAGE 4A & STAGE 4B STACKED BRANCH */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:w-[23%] lg:flex-col lg:gap-4">
              <button
                type="button"
                onClick={() => selectStage('s4a')}
                className={cardClass('s4a')}
              >
                <span className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-wide text-[#0F172A] leading-snug">
                  Stage 4A:
                  <br />
                  BI Reporting &amp; Dashboards
                </span>
                <div className="my-2.5 w-full">
                  <Stage4AIcon />
                </div>
                <span className="text-xs font-medium text-slate-600">
                  (Metabase / Power BI)
                </span>
              </button>

              <button
                type="button"
                onClick={() => selectStage('s4b')}
                className={cardClass('s4b')}
              >
                <span className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-wide text-[#0F172A] leading-snug">
                  Stage 4B:
                  <br />
                  Alerting System
                </span>
                <div className="my-2.5 w-full">
                  <Stage4BIcon />
                </div>
                <span className="text-xs font-medium text-slate-600">
                  (Email, WhatsApp, Slack, SMS)
                </span>
              </button>
            </div>
          </div>

          {/* Interactive Selected Stage Detail Bar */}
          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="tabular-nums-mono font-bold uppercase text-[#2563EB]">
                  {activeStage.toUpperCase()} · {activeNote.badge}
                </span>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span className="text-slate-500">{preset.label}</span>
              </div>
              <p className="mt-1 text-sm font-medium text-[#0F172A]">
                {activeNote.detail}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate(preset.route)}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2 text-xs sm:text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#2563EB]"
            >
              <span>Open {preset.label.split(' ')[0]} Flow</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
