import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BellRing,
  Database,
  Layers,
  Pause,
  Play,
} from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { type SiteRoute } from './ProposalHeader';

interface DynamicOverviewDashboardProps {
  onNavigate: (route: SiteRoute) => void;
}

interface TransactionItem {
  id: string;
  time: string;
  ref: string;
  text: string;
  amountOrMetric: string;
  tag: string;
  tone: 'green' | 'amber' | 'terracotta';
}

interface DashboardLens {
  id: Exclude<SiteRoute, 'home'>;
  shortTab: string;
  sourceBadge: string;
  headline: string;
  explainSource: string;
  explainVisual: string;
  explainAction: string;
  ringPercent: number;
  ringLabel: string;
  sparkPath: string;
  sparkArea: string;
  kpis: Array<{
    label: string;
    baseValue: number;
    prefix?: string;
    suffix?: string;
    note: string;
    tone: 'green' | 'amber' | 'terracotta';
    incrementOnTick?: boolean;
  }>;
  bars: Array<{ label: string; pct: number; color: string; count: string }>;
  transactions: TransactionItem[];
}

const CYCLE_MS = 6500;

const LENSES: DashboardLens[] = [
  {
    id: 'erp-wrapper',
    shortTab: 'Manufacturing',
    sourceBadge: 'Local ERP Auto-Sync',
    headline: 'Sales Order → Delivery Challan',
    explainSource: 'Pulls ERP orders, BOM stock & dispatch logs',
    explainVisual: 'Tracks shop-floor stages & ready challans live',
    explainAction: 'Sends WhatsApp alerts on low stock or delays',
    ringPercent: 88,
    ringLabel: 'On-Time Dispatch',
    sparkPath: 'M 8 50 L 48 42 L 88 46 L 128 28 L 168 32 L 208 16 L 248 10',
    sparkArea: 'M 8 50 L 48 42 L 88 46 L 128 28 L 168 32 L 208 16 L 248 10 L 248 62 L 8 62 Z',
    kpis: [
      { label: 'Active Orders', baseValue: 18, note: 'Production & QC', tone: 'green', incrementOnTick: true },
      { label: 'Challans Issued', baseValue: 12, note: 'DC #194+ logged', tone: 'amber', incrementOnTick: true },
      { label: 'Low Stock Bins', baseValue: 2, note: 'Alert fired', tone: 'terracotta' },
    ],
    bars: [
      { label: 'Sales Orders Logged', pct: 94, color: '#1B5E3C', count: '24' },
      { label: 'Raw Material Cleared', pct: 82, color: '#2F7A53', count: '21' },
      { label: 'Production & Quality Check', pct: 68, color: '#D97706', count: '17' },
      { label: 'Delivery Challan Dispatched', pct: 52, color: '#C25934', count: '12' },
    ],
    transactions: [
      { id: 'm1', time: '09:12', ref: 'SO #408', text: 'Passed QC → moved to Dispatch Bay', amountOrMetric: '420 pcs', tag: 'SYNCED', tone: 'green' },
      { id: 'm2', time: '09:16', ref: 'BIN B-04', text: 'Steel Rod below reorder level', amountOrMetric: '12 kg', tag: 'ALERT', tone: 'terracotta' },
      { id: 'm3', time: '09:21', ref: 'DC #194', text: 'Delivery Challan issued & verified', amountOrMetric: 'Shipped', tag: 'CHALLAN', tone: 'amber' },
      { id: 'm4', time: '09:26', ref: 'SO #411', text: 'Raw material allocated from Store A', amountOrMetric: '180 pcs', tag: 'AUTO', tone: 'green' },
      { id: 'm5', time: '09:31', ref: 'DC #195', text: 'Dispatch PDF mailed to client', amountOrMetric: 'Sent', tag: 'MAILED', tone: 'green' },
    ],
  },
  {
    id: 'erp-wrapper',
    shortTab: 'Real Estate',
    sourceBadge: 'ERP + Site Register Sync',
    headline: 'Plot Inventory, Collections & Projects',
    explainSource: 'Merges ERP vouchers with site hold & consent logs',
    explainVisual: 'Color-codes Free, Hold, Booked & Registered plots',
    explainAction: 'Flags overdue instalments & expiring holds',
    ringPercent: 84,
    ringLabel: 'Member Consent',
    sparkPath: 'M 8 52 L 48 46 L 88 36 L 128 38 L 168 24 L 208 20 L 248 12',
    sparkArea: 'M 8 52 L 48 46 L 88 36 L 128 38 L 168 24 L 208 20 L 248 12 L 248 62 L 8 62 Z',
    kpis: [
      { label: 'Free Plots', baseValue: 42, note: 'Phase 1 & 2', tone: 'green' },
      { label: 'Receipts Synced', baseValue: 29, note: 'ERP matched', tone: 'amber', incrementOnTick: true },
      { label: 'Overdue Dues', baseValue: 6, note: 'Alert triggered', tone: 'terracotta' },
    ],
    bars: [
      { label: 'Available Plot Inventory', pct: 76, color: '#1B5E3C', count: '42' },
      { label: 'Booked & Registered Units', pct: 64, color: '#2F7A53', count: '60' },
      { label: 'Active Site Holds (48h)', pct: 34, color: '#D97706', count: '16' },
      { label: 'Overdue Instalment Alerts', pct: 22, color: '#C25934', count: '06' },
    ],
    transactions: [
      { id: 'r1', time: '08:45', ref: 'PLOT A-12', text: 'Booking receipt verified in ERP', amountOrMetric: '₹4.5 L', tag: 'GREEN', tone: 'green' },
      { id: 'r2', time: '09:05', ref: 'PLOT C-04', text: 'Instalment overdue by 7 days', amountOrMetric: '₹8.2 L', tag: 'WHATSAPP', tone: 'terracotta' },
      { id: 'r3', time: '09:14', ref: 'WING B', text: 'Member consent signed & updated', amountOrMetric: '84%', tag: 'SYNCED', tone: 'amber' },
      { id: 'r4', time: '09:22', ref: 'PLOT D-02', text: '48h hold expired → released free', amountOrMetric: 'Free', tag: 'AUTO', tone: 'green' },
      { id: 'r5', time: '09:30', ref: 'RENT RUN', text: 'Transit-rent payout list verified', amountOrMetric: '32 Flats', tag: 'READY', tone: 'amber' },
    ],
  },
  {
    id: 'excel-automation',
    shortTab: 'Excel Mail',
    sourceBadge: 'Google Apps Script Trigger',
    headline: 'Excel Reporting & 08:30 AM Auto Mail',
    explainSource: 'Pulls daily multi-tab sheets & locks formulas',
    explainVisual: 'Generates executive PDF briefs & HTML tables',
    explainAction: 'Emails Directors, Accounts & Clients at 08:30 AM',
    ringPercent: 100,
    ringLabel: 'Mail Delivery',
    sparkPath: 'M 8 44 L 48 40 L 88 30 L 128 26 L 168 18 L 208 14 L 248 9',
    sparkArea: 'M 8 44 L 48 40 L 88 30 L 128 26 L 168 18 L 208 14 L 248 9 L 248 62 L 8 62 Z',
    kpis: [
      { label: 'Sheets Merged', baseValue: 6, note: 'Zero copy-paste', tone: 'green' },
      { label: 'Formula Checks', baseValue: 148, note: '0 errors found', tone: 'amber', incrementOnTick: true },
      { label: 'Mails Sent', baseValue: 14, note: '08:30 AM batch', tone: 'terracotta', incrementOnTick: true },
    ],
    bars: [
      { label: 'Dispatch & Ledger Validation', pct: 100, color: '#1B5E3C', count: 'CLEAN' },
      { label: 'Executive PDF Brief Builder', pct: 94, color: '#D97706', count: '3 PDF' },
      { label: 'Director & Accounts Digest', pct: 100, color: '#2F7A53', count: 'SENT' },
      { label: 'Automated Client Notices', pct: 88, color: '#C25934', count: '11 SENT' },
    ],
    transactions: [
      { id: 'e1', time: '08:29', ref: 'XLSX SYNC', text: '6 sheets merged & ranges locked', amountOrMetric: '0 Errors', tag: 'VALID', tone: 'green' },
      { id: 'e2', time: '08:30', ref: 'MAIL #01', text: 'Director Morning Brief.pdf sent', amountOrMetric: '420 KB', tag: 'SENT', tone: 'green' },
      { id: 'e3', time: '08:30', ref: 'MAIL #02', text: 'Pending Dispatch sent to Plant', amountOrMetric: '5 Orders', tag: 'SENT', tone: 'amber' },
      { id: 'e4', time: '08:31', ref: 'MAIL #03', text: 'Overdue reminders sent to clients', amountOrMetric: '6 Mails', tag: 'BATCH', tone: 'terracotta' },
      { id: 'e5', time: '08:31', ref: 'AUDIT TAB', text: 'Delivery timestamps logged back', amountOrMetric: 'Logged', tag: 'AUDIT', tone: 'green' },
    ],
  },
  {
    id: 'web-cloud',
    shortTab: 'Bot & Cloud',
    sourceBadge: 'WhatsApp Bot + Managed Cloud',
    headline: 'Operations Chatbot & Cloud Web Health',
    explainSource: 'Links website forms & WhatsApp queries to live data',
    explainVisual: 'Monitors response speed, SSL health & web leads',
    explainAction: 'Replies in <2s & routes enquiries automatically',
    ringPercent: 99,
    ringLabel: 'Cloud Uptime',
    sparkPath: 'M 8 40 L 48 34 L 88 32 L 128 22 L 168 18 L 208 14 L 248 10',
    sparkArea: 'M 8 40 L 48 34 L 88 32 L 128 22 L 168 18 L 208 14 L 248 10 L 248 62 L 8 62 Z',
    kpis: [
      { label: 'Bot Replies', baseValue: 38, note: '1.2s avg reply', tone: 'green', incrementOnTick: true },
      { label: 'Cloud Uptime', baseValue: 99, suffix: '%', note: 'Auto-SSL & CDN', tone: 'amber' },
      { label: 'Web Leads', baseValue: 12, note: 'Synced live', tone: 'terracotta', incrementOnTick: true },
    ],
    bars: [
      { label: 'WhatsApp Role-Checked Queries', pct: 92, color: '#C25934', count: '38' },
      { label: 'Managed Cloud SSL & Uptime', pct: 99, color: '#1B5E3C', count: '99.9%' },
      { label: 'Website Enquiries Captured', pct: 76, color: '#D97706', count: '12' },
      { label: 'Nightly Encrypted Backups', pct: 100, color: '#14492E', count: 'ACTIVE' },
    ],
    transactions: [
      { id: 'c1', time: '09:14', ref: 'WA BOT', text: 'Answered “SO #408 challan?”', amountOrMetric: '1.2 sec', tag: 'VERIFIED', tone: 'green' },
      { id: 'c2', time: '09:19', ref: 'WEB LEAD', text: 'New discovery enquiry captured', amountOrMetric: 'Synced', tag: 'NEW LEAD', tone: 'amber' },
      { id: 'c3', time: '09:24', ref: 'WA BOT', text: 'Answered “Free plots Phase 1?”', amountOrMetric: '14 Free', tag: 'ROLE OK', tone: 'green' },
      { id: 'c4', time: '09:28', ref: 'CLOUD SSL', text: 'Auto-scale health check passed', amountOrMetric: '0.9s', tag: 'HEALTHY', tone: 'green' },
      { id: 'c5', time: '09:33', ref: 'PORTAL', text: 'Dealer downloaded invoice PDF', amountOrMetric: 'HTTPS', tag: 'LIVE', tone: 'amber' },
    ],
  },
  {
    id: 'custom-automation',
    shortTab: 'Custom Flow',
    sourceBadge: 'Tailored to Your Business Rules',
    headline: 'Custom Automation — Built Around Your Workflows',
    explainSource: 'We study your exact daily steps, registers & approvals',
    explainVisual: 'Connects ERP, Excel, WhatsApp, PDFs & web into one flow',
    explainAction: 'Runs your business rules automatically within 4 weeks',
    ringPercent: 95,
    ringLabel: 'Workflow Fit',
    sparkPath: 'M 8 50 L 48 40 L 88 34 L 128 24 L 168 18 L 208 13 L 248 9',
    sparkArea: 'M 8 50 L 48 40 L 88 34 L 128 24 L 168 18 L 208 13 L 248 9 L 248 62 L 8 62 Z',
    kpis: [
      { label: 'Custom Rules Active', baseValue: 14, note: 'Matched to ops', tone: 'green', incrementOnTick: true },
      { label: 'Auto PDFs & Mails', baseValue: 32, note: 'Zero manual work', tone: 'amber', incrementOnTick: true },
      { label: 'Approval Handoffs', baseValue: 9, note: 'WhatsApp verified', tone: 'terracotta' },
    ],
    bars: [
      { label: 'Workflow Discovery & Rule Mapping', pct: 100, color: '#1B5E3C', count: '100%' },
      { label: 'Automated Quote & Challan PDFs', pct: 92, color: '#D97706', count: '32' },
      { label: 'Cross-Department Approval Triggers', pct: 86, color: '#2F7A53', count: '14' },
      { label: 'ERP ↔ Excel ↔ WhatsApp Sync', pct: 95, color: '#C25934', count: 'LIVE' },
    ],
    transactions: [
      { id: 'x1', time: '09:10', ref: 'RULE #04', text: 'Custom quote PDF generated from sheet & mailed', amountOrMetric: 'Auto PDF', tag: 'CUSTOM', tone: 'green' },
      { id: 'x2', time: '09:15', ref: 'APPROVAL', text: 'Purchase request approved on WhatsApp → logged', amountOrMetric: 'Signed', tag: 'SYNCED', tone: 'amber' },
      { id: 'x3', time: '09:20', ref: 'GST RECON', text: 'Daily billing ledger matched automatically', amountOrMetric: '0 Diff', tag: 'CLEAN', tone: 'green' },
      { id: 'x4', time: '09:26', ref: 'HANDOFF', text: 'Sales order cleared → Store & Accounts notified', amountOrMetric: '2 Teams', tag: 'AUTO', tone: 'terracotta' },
      { id: 'x5', time: '09:32', ref: 'CUSTOM', text: 'Weekly owner summary compiled per business KPI', amountOrMetric: 'Ready', tag: 'DELIVERED', tone: 'green' },
    ],
  },
];

export function DynamicOverviewDashboard({ onNavigate }: DynamicOverviewDashboardProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [txOffset, setTxOffset] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const lens = LENSES[activeIdx];
  const isCycleRunning = autoPlay && !hoverPaused;

  useEffect(() => {
    if (!isCycleRunning || prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % LENSES.length);
      setTxOffset(0);
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isCycleRunning]);

  useEffect(() => {
    if (!autoPlay || prefersReducedMotion()) return;
    const txTimer = window.setInterval(() => {
      setTxOffset((prev) => prev + 1);
    }, 2100);
    return () => window.clearInterval(txTimer);
  }, [autoPlay, activeIdx]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const bars = el.querySelectorAll('[data-dash-bar-fill]');
      const ring = el.querySelector('[data-dash-ring]');

      gsap.fromTo(
        bars,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 0.6,
          stagger: 0.05,
          ease: 'power3.out',
        }
      );

      if (ring) {
        const circumference = 2 * Math.PI * 26;
        const targetOffset = circumference * (1 - lens.ringPercent / 100);
        gsap.fromTo(
          ring,
          { strokeDashoffset: circumference },
          {
            strokeDashoffset: targetOffset,
            duration: 0.8,
            ease: 'power2.out',
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [activeIdx, lens.ringPercent]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;
    const newest = el.querySelector('[data-dash-tx-newest]');
    if (!newest) return;

    gsap.fromTo(
      newest,
      { y: -10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' }
    );
  }, [txOffset, activeIdx]);

  const totalTx = lens.transactions.length;
  const visibleTransactions = Array.from({ length: 4 }, (_, i) => {
    const idx = ((totalTx - (txOffset % totalTx)) + i) % totalTx;
    return lens.transactions[idx];
  });

  const circumference = 2 * Math.PI * 26;
  const staticRingOffset = circumference * (1 - lens.ringPercent / 100);

  return (
    <section
      id="main-dashboard-preview"
      aria-label="Full-screen operational dashboard"
      className="flex min-h-[calc(100dvh-4.4rem)] xl:h-[calc(100dvh-4.4rem)] xl:min-h-[620px] w-full flex-col border-b border-[#D8CEBC] px-2.5 pt-2 pb-3 sm:px-4 lg:px-5"
    >
      {/* Full-Viewport Edge-to-Edge Auto-Fitting Dashboard Shell */}
      <div
        ref={containerRef}
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
        className="blueprint-stage flex flex-1 min-h-0 w-full flex-col justify-between gap-2.5 sm:gap-3 rounded-2xl border-2 border-[#141D18]/15 bg-white p-3 sm:p-4 lg:p-5 shadow-[0_22px_50px_-28px_rgba(20,29,24,0.25)]"
      >
        <span
          aria-hidden="true"
          className="blueprint-corner blueprint-corner-tl -top-1.5 -left-1.5 border-t-2 border-l-2 border-[#1B5E3C]/70 rounded-tl-sm"
        />
        <span
          aria-hidden="true"
          className="blueprint-corner blueprint-corner-tr -top-1.5 -right-1.5 border-t-2 border-r-2 border-[#1B5E3C]/70 rounded-tr-sm"
        />
        <span
          aria-hidden="true"
          className="blueprint-corner blueprint-corner-bl -bottom-1.5 -left-1.5 border-b-2 border-l-2 border-[#1B5E3C]/70 rounded-bl-sm"
        />
        <span
          aria-hidden="true"
          className="blueprint-corner blueprint-corner-br -bottom-1.5 -right-1.5 border-b-2 border-r-2 border-[#1B5E3C]/70 rounded-br-sm"
        />

        {/* ROW 1: Unified Single-Row Command Bar (Title + Auto-Transition Tabs + Actions) */}
        <div className="flex flex-col gap-2 border-b border-[#EFEAE0] pb-2.5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 min-w-0">
            <h1 className="font-display text-base sm:text-lg lg:text-xl font-bold leading-snug tracking-tight text-[#141D18] line-clamp-2 sm:truncate">
              {lens.headline}
            </h1>
            <span className="tabular-nums-mono text-[10px] font-bold uppercase tracking-wider text-[#C25934] shrink-0">
              {lens.sourceBadge} · Sample data
            </span>
          </div>

          <div className="flex items-center gap-1.5 min-w-0">
            <div
              role="tablist"
              aria-label="Switch dashboard view"
              className="no-scrollbar flex flex-1 items-center gap-1.5 overflow-x-auto sm:flex-none"
            >
              {LENSES.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.shortTab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveIdx(idx);
                      setTxOffset(0);
                    }}
                    className={`relative shrink-0 overflow-hidden min-h-8 rounded-lg border px-2.5 py-1 text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#1B5E3C] ${
                      active
                        ? 'border-[#141D18] bg-[#141D18] text-white'
                        : 'border-[#D8CEBC] bg-[#FAF8F3] text-[#435149] hover:border-[#1B5E3C] hover:text-[#141D18]'
                    }`}
                  >
                    <span
                      className={`mr-1 tabular-nums-mono text-[10px] ${
                        active ? 'text-[#FDE68A]' : 'text-[#C25934]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    {item.shortTab}
                    {active && isCycleRunning && (
                      <span
                        key={`${activeIdx}-progress`}
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#6EE7B7]"
                        style={{
                          animation: `dash-tab-progress ${CYCLE_MS}ms linear forwards`,
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setAutoPlay((prev) => !prev)}
              aria-label={autoPlay ? 'Pause auto transitions' : 'Resume auto transitions'}
              title={autoPlay ? 'Pause auto transitions' : 'Resume auto transitions'}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D8CEBC] bg-[#FAF8F3] text-[#141D18] transition-colors hover:border-[#1B5E3C] hover:bg-white"
            >
              {autoPlay ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onNavigate(lens.id)}
              className="btn-creative inline-flex h-8 shrink-0 items-center gap-1 rounded-lg bg-[#1B5E3C] px-2.5 sm:px-3 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#14492E]"
            >
              <span>Explore</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* ROW 2: Ultra-Clean Inline 3-Step Self-Explaining Strip */}
        <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
          <div className="flex items-center gap-2 rounded-lg border border-[#EFEAE0] bg-[#FAF7F0] px-3 py-1.5">
            <Database className="h-3.5 w-3.5 shrink-0 text-[#1B5E3C]" aria-hidden="true" />
            <p className="truncate text-[11px] sm:text-xs text-[#3D4A43]">
              <strong className="tabular-nums-mono text-[10px] uppercase text-[#1B5E3C] mr-1.5">
                01 In
              </strong>
              {lens.explainSource}
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-[#EFEAE0] bg-[#FAF7F0] px-3 py-1.5">
            <Layers className="h-3.5 w-3.5 shrink-0 text-[#B45309]" aria-hidden="true" />
            <p className="truncate text-[11px] sm:text-xs text-[#3D4A43]">
              <strong className="tabular-nums-mono text-[10px] uppercase text-[#B45309] mr-1.5">
                02 View
              </strong>
              {lens.explainVisual}
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-[#EFEAE0] bg-[#FAF7F0] px-3 py-1.5">
            <BellRing className="h-3.5 w-3.5 shrink-0 text-[#C25934]" aria-hidden="true" />
            <p className="truncate text-[11px] sm:text-xs text-[#3D4A43]">
              <strong className="tabular-nums-mono text-[10px] uppercase text-[#C25934] mr-1.5">
                03 Act
              </strong>
              {lens.explainAction}
            </p>
          </div>
        </div>

        {/* ROW 3: Balanced 4-Card KPI + Radial Gauge & Sparkline Strip */}
        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {lens.kpis.map((kpi) => {
            const liveValue = kpi.incrementOnTick
              ? kpi.baseValue + (txOffset % 4)
              : kpi.baseValue;
            const formatted =
              liveValue < 10 && !kpi.suffix
                ? `0${liveValue}`
                : `${kpi.prefix ?? ''}${liveValue}${kpi.suffix ?? ''}`;

            const toneBorder =
              kpi.tone === 'terracotta'
                ? 'border-[#C25934]/35 bg-[#F9ECE6]/45'
                : kpi.tone === 'amber'
                  ? 'border-[#D97706]/35 bg-[#FEF3C7]/40'
                  : 'border-[#1B5E3C]/30 bg-[#E8F1EC]/50';
            const toneValue =
              kpi.tone === 'terracotta'
                ? 'text-[#A54725]'
                : kpi.tone === 'amber'
                  ? 'text-[#92400E]'
                  : 'text-[#14492E]';

            return (
              <div
                key={kpi.label}
                className={`flex flex-col justify-between rounded-xl border px-3 py-2.5 sm:px-4 sm:py-3 transition-transform duration-200 hover:-translate-y-0.5 ${toneBorder}`}
              >
                <p className="truncate text-[11px] sm:text-xs font-semibold text-[#435149]">
                  {kpi.label}
                </p>
                <div className="mt-1 flex items-baseline justify-between gap-2">
                  <p
                    className={`tabular-nums-mono text-2xl sm:text-3xl font-bold leading-none ${toneValue}`}
                  >
                    {formatted}
                  </p>
                  <p className="truncate text-[10px] sm:text-[11px] text-[#526058]">
                    {kpi.note}
                  </p>
                </div>
              </div>
            );
          })}

          {/* 4th Card: Live Radial Gauge + Trend Sparkline */}
          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#DFD7C8] bg-[#FAF8F3] px-2.5 py-2 sm:px-3.5 min-w-0">
            <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
              <svg
                viewBox="0 0 64 64"
                className="h-11 w-11 sm:h-14 sm:w-14 shrink-0"
                aria-hidden="true"
              >
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  fill="none"
                  stroke="#E5DEC9"
                  strokeWidth="5.5"
                />
                <circle
                  data-dash-ring
                  cx="32"
                  cy="32"
                  r="26"
                  fill="none"
                  stroke="#1B5E3C"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={staticRingOffset}
                  transform="rotate(-90 32 32)"
                />
                <text
                  x="32"
                  y="36"
                  textAnchor="middle"
                  fill="#141D18"
                  fontSize="11.5"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {lens.ringPercent}%
                </text>
              </svg>

              <div className="min-w-0">
                <p className="truncate text-[11px] sm:text-xs font-bold text-[#141D18]">
                  {lens.ringLabel}
                </p>
                <p className="tabular-nums-mono text-[9.5px] text-[#6B766F]">
                  7-day trend
                </p>
              </div>
            </div>

            <svg
              viewBox="0 0 256 64"
              fill="none"
              className="hidden sm:block h-9 w-20 xl:w-24 shrink-0"
              aria-hidden="true"
            >
              <path d={lens.sparkArea} fill="#1B5E3C" fillOpacity="0.14" />
              <path
                d={lens.sparkPath}
                stroke="#1B5E3C"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* ROW 4: Flex-Grow Full-Height Split Stage (auto-stretches to fill viewport cleanly!) */}
        <div className="grid flex-1 min-h-0 grid-cols-1 gap-3 lg:grid-cols-12">
          {/* Left 6 Cols: Live Pipeline Breakdown */}
          <div className="flex flex-col justify-between rounded-xl border border-[#EFEAE0] bg-[#FAF8F3] p-3.5 sm:p-4 lg:col-span-6 min-h-0">
            <div className="flex items-center justify-between gap-2">
              <p className="tabular-nums-mono text-[11px] font-bold uppercase tracking-wider text-[#141D18]">
                Live Pipeline Breakdown
              </p>
              <span className="tabular-nums-mono text-[10px] text-[#6B766F]">
                Sample data
              </span>
            </div>

            <div className="mt-2 flex flex-1 flex-col justify-around gap-2">
              {lens.bars.map((bar) => (
                <div key={bar.label}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-medium text-[#18221D]">{bar.label}</span>
                    <span className="tabular-nums-mono font-bold text-[#3D4A43]">
                      {bar.count}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E8E2D4]">
                    <div
                      data-dash-bar-fill
                      className="h-full rounded-full"
                      style={{
                        width: `${bar.pct}%`,
                        backgroundColor: bar.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 6 Cols: Auto Transactions Stream */}
          <div className="flex flex-col justify-between rounded-xl border border-[#141D18] bg-[#141D18] p-3.5 sm:p-4 text-[#F6F2E8] lg:col-span-6 min-h-0 overflow-hidden">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
              <p className="tabular-nums-mono text-[11px] font-bold uppercase tracking-wider text-[#FDE68A]">
                Auto Transactions Stream
              </p>
              <span className="tabular-nums-mono text-[10px] text-[#6EE7B7]">
                Auto-syncing · Sample data
              </span>
            </div>

            <div className="mt-2 flex flex-1 flex-col justify-between gap-1.5 min-h-0">
              {visibleTransactions.map((tx, idx) => {
                const tagColor =
                  tx.tone === 'terracotta'
                    ? 'text-[#FCA5A5]'
                    : tx.tone === 'amber'
                      ? 'text-[#FDE68A]'
                      : 'text-[#6EE7B7]';

                return (
                  <div
                    key={`${tx.id}-${txOffset}-${idx}`}
                    data-dash-tx-newest={idx === 0 ? 'true' : undefined}
                    className={`flex items-center justify-between gap-2.5 rounded-lg border px-3 py-1.5 sm:py-2 transition-colors ${
                      idx === 0
                        ? 'border-[#6EE7B7]/40 bg-[#1F3128]'
                        : 'border-white/10 bg-[#1B2520]'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="tabular-nums-mono text-[10px] text-[#8FB39F]">
                          {tx.time}
                        </span>
                        <span className="tabular-nums-mono text-[10px] font-bold text-[#FDE68A]">
                          {tx.ref}
                        </span>
                        <span className="hidden xl:inline truncate text-xs text-[#E8F1EC]">
                          {tx.text}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-[11px] text-[#E8F1EC] xl:hidden">
                        {tx.text}
                      </p>
                    </div>

                    <div className="shrink-0 text-right flex flex-col items-end gap-0.5 sm:flex-row sm:items-center sm:gap-2.5">
                      <span className="tabular-nums-mono text-[11px] sm:text-xs font-bold text-white whitespace-nowrap">
                        {tx.amountOrMetric}
                      </span>
                      <span className={`tabular-nums-mono text-[9px] sm:text-[9.5px] font-bold whitespace-nowrap ${tagColor}`}>
                        {tx.tag}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
