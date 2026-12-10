import { type ReactNode, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Pause,
  Play,
} from 'lucide-react';
import { useDiscoveryChat } from '../lib/discoveryChatContext';
import { AUTOMATION_OPTIONS } from './CuteWhatsAppBot';
import { type SiteRoute } from './ProposalHeader';

export interface PipelineStep {
  num: string;
  stageTag: string;
  label: string;
  source: string;
  engine: string;
  output: string;
}

interface PipelineSubSiteShellProps {
  stageBadge: string;
  title: string;
  subtitle: string;
  defaultOffering: string;
  onNavigate: (route: SiteRoute) => void;
  topControls?: ReactNode;
  children: ReactNode;
}

export function PipelineSubSiteShell({
  stageBadge,
  title,
  subtitle,
  defaultOffering,
  onNavigate,
  topControls,
  children,
}: PipelineSubSiteShellProps) {
  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      {/* Clean Sub-Site Header */}
      <section className="border-b border-slate-200 bg-white py-6 sm:py-9">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 hover:text-[#0F172A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All 4 Stages</span>
            </button>
            <span className="tabular-nums-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              {stageBadge} · Sample data
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A]">
                {title}
              </h1>
              <p className="mt-1 text-sm sm:text-base text-slate-600">
                {subtitle}
              </p>
            </div>
            {topControls && <div className="shrink-0">{topControls}</div>}
          </div>
        </div>
      </section>

      <div>{children}</div>

      <FourWeekDeliveryStrip />
      <DiscoveryFooterCta defaultOffering={defaultOffering} />
    </div>
  );
}

interface InteractiveStageRunnerProps {
  kicker: string;
  heading: string;
  steps: PipelineStep[];
  renderVisual: (activeIdx: number, step: PipelineStep) => ReactNode;
}

export function InteractiveStageRunner({
  kicker,
  heading,
  steps,
  renderVisual,
}: InteractiveStageRunnerProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const current = steps[activeIdx] ?? steps[0];

  return (
    <section className="border-b border-slate-200 py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <p className="tabular-nums-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              {kicker}
            </p>
            <h2 className="mt-1 font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#0F172A]">
              {heading}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setAutoPlay((p) => !p);
              setActiveIdx((i) => (i + 1) % steps.length);
            }}
            aria-label={autoPlay ? 'Step forward' : 'Next step'}
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
          >
            {autoPlay ? (
              <Pause className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
            )}
            <span>Next Step</span>
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs">
          {/* Clean SVG Stage Visual */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] p-2 sm:p-4">
            {renderVisual(activeIdx, current)}
          </div>

          {/* 3-Step Architecture Flow Summary */}
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5">
              <div>
                <span className="tabular-nums-mono block text-[10px] font-semibold uppercase text-slate-500">
                  Stage 1 · Reads
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#0F172A]">
                  {current.source}
                </span>
              </div>
              <ArrowRight className="hidden sm:block h-4 w-4 text-slate-400" aria-hidden="true" />
            </div>

            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5">
              <div>
                <span className="tabular-nums-mono block text-[10px] font-semibold uppercase text-slate-500">
                  Stage 2–3 · ETL &amp; PostgreSQL
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#1D4ED8]">
                  {current.engine}
                </span>
              </div>
              <ArrowRight className="hidden sm:block h-4 w-4 text-[#2563EB]" aria-hidden="true" />
            </div>

            <div className="flex items-center justify-between rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-2.5">
              <div>
                <span className="tabular-nums-mono block text-[10px] font-semibold uppercase text-[#1D4ED8]">
                  Stage 4A/4B · Output
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#0F172A]">
                  {current.output}
                </span>
              </div>
              <span className="tabular-nums-mono text-xs font-bold text-[#2563EB]">
                {current.num}
              </span>
            </div>
          </div>

          {/* Interactive Step Tabs */}
          <div
            role="tablist"
            aria-label={heading}
            className={`mt-4 grid gap-2 ${
              steps.length === 6
                ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
                : 'grid-cols-2 sm:grid-cols-4'
            }`}
          >
            {steps.map((s, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={s.num}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIdx(idx)}
                  className={`flex min-h-12 flex-col justify-center rounded-xl border px-3 py-2 text-left transition-colors ${
                    active
                      ? 'border-[#2563EB] bg-[#0F172A] text-white'
                      : 'border-slate-200 bg-white text-[#0F172A] hover:border-[#2563EB]/60 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`tabular-nums-mono text-[10px] font-bold ${
                      active ? 'text-[#38BDF8]' : 'text-[#2563EB]'
                    }`}
                  >
                    {s.num} · {s.stageTag}
                  </span>
                  <span className="mt-0.5 text-xs font-bold truncate">
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const DELIVERY_WEEKS = [
  { week: 'Week 1', stage: 'Stage 1 → 2', title: 'Read-Only ERP & Python ETL', pct: 25 },
  { week: 'Week 2', stage: 'Stage 3', title: 'PostgreSQL Warehouse Schema', pct: 50 },
  { week: 'Week 3', stage: 'Stage 4A', title: 'Metabase / Power BI Views', pct: 75 },
  { week: 'Week 4', stage: 'Stage 4B', title: 'Email, WhatsApp & Go-Live', pct: 100 },
] as const;

export function FourWeekDeliveryStrip() {
  return (
    <section
      id="delivery"
      aria-label="4-week delivery roadmap"
      className="border-b border-slate-200 bg-white py-10 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="tabular-nums-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              4-Week Implementation Track
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              All 4 stages live in 28 days.
            </h2>
          </div>
          <span className="tabular-nums-mono text-xs text-slate-500">
            Zero ERP downtime
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DELIVERY_WEEKS.map((item) => (
            <div
              key={item.week}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="tabular-nums-mono font-bold text-[#2563EB]">
                    {item.week}
                  </span>
                  <span className="tabular-nums-mono text-slate-500">
                    {item.stage}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-sm sm:text-base font-bold text-[#0F172A]">
                  {item.title}
                </h3>
              </div>

              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-[#2563EB]"
                  style={{ width: `${item.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DiscoveryFooterCta({
  defaultOffering,
}: {
  defaultOffering?: string;
}) {
  const { openDiscoveryChat } = useDiscoveryChat();

  return (
    <section
      id="book-discovery"
      aria-label="Book a discovery call"
      className="bg-[#0F172A] py-12 sm:py-16 text-white"
    >
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p className="tabular-nums-mono text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
          Start Your 4-Stage Pipeline
        </p>
        <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
          Book a 1-hour discovery.
        </h2>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {AUTOMATION_OPTIONS.map((item) => {
            const isDefault = defaultOffering === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => openDiscoveryChat(item.value)}
                className={`min-h-10 rounded-lg border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  isDefault
                    ? 'border-[#38BDF8] bg-[#2563EB] text-white'
                    : 'border-slate-700 bg-slate-800/80 text-slate-200 hover:border-[#38BDF8] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => openDiscoveryChat(defaultOffering)}
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#1D4ED8]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Book Discovery</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
