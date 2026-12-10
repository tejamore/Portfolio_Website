import { useState } from 'react';
import { CheckCircle2, Database, ShieldCheck, Smartphone } from 'lucide-react';
import { PipelineSubSiteShell } from '../components/PipelineSubSiteShell';
import { type SiteRoute } from '../components/ProposalHeader';

interface ChatbotPageProps {
  showTechnical: boolean;
  onNavigate: (route: SiteRoute) => void;
}

interface QueryDemo {
  id: string;
  prompt: string;
  role: string;
  sqlSource: string;
  channels: string;
  reply: string;
  latency: string;
}

const QUERY_DEMOS: QueryDemo[] = [
  {
    id: 'flat-due',
    prompt: 'Flat A-402 due?',
    role: 'Sales Manager · Verified',
    sqlSource: 'pg.property_ledgers WHERE unit = "A-402"',
    channels: 'WhatsApp + Email',
    reply: 'Flat A-402 (5th Slab): ₹4.20L due · 6 days overdue. Auto demand PDF sent to buyer.',
    latency: '1.1s',
  },
  {
    id: 'so-408',
    prompt: 'SO #408 status?',
    role: 'Plant Director · Verified',
    sqlSource: 'pg.dispatch_tracker WHERE so_no = 408',
    channels: 'WhatsApp + Slack',
    reply: 'SO #408 (240 Panels): QC Passed 96.6%. Packed at Bay 2 · Vehicle MH-12-TR-4410.',
    latency: '0.9s',
  },
  {
    id: 'free-plots',
    prompt: 'Free plots Wing A?',
    role: 'Site Executive · Verified',
    sqlSource: 'pg.unit_inventory WHERE status = "AVAILABLE"',
    channels: 'WhatsApp',
    reply: '4 plots free right now: A-04, B-03, C-02, C-04. Reply with plot code for instant Cost Sheet PDF.',
    latency: '0.8s',
  },
  {
    id: 'low-stock',
    prompt: 'Low stock alerts?',
    role: 'Store Head · Verified',
    sqlSource: 'pg.store_bins WHERE qty < reorder_min',
    channels: 'Email + WhatsApp + SMS',
    reply: '2 items below min level: CRCA 1.2mm (42 sheets left) & Zinc Primer (18L left). PO draft ready.',
    latency: '1.0s',
  },
];

export function ChatbotPage({ onNavigate }: ChatbotPageProps) {
  const [activeId, setActiveId] = useState(QUERY_DEMOS[0].id);
  const current = QUERY_DEMOS.find((q) => q.id === activeId) ?? QUERY_DEMOS[0];

  return (
    <PipelineSubSiteShell
      stageBadge="Stage 3 → Stage 4B · Alerting & Ops Bot"
      title="Stage 4B: Alerting System & WhatsApp Ops Bot"
      subtitle="Role-authenticated alerts and instant lookups over PostgreSQL — zero guesswork, zero ERP logins."
      defaultOffering="Operations Chatbot"
      onNavigate={onNavigate}
    >
      <section className="border-b border-slate-200 py-8 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5">
            <p className="tabular-nums-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Interactive Stage 4B Simulator
            </p>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
              Tap a sample command to trace PostgreSQL → Role Gate → Reply.
            </h2>
          </div>

          {/* Prompt Selector Buttons */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {QUERY_DEMOS.map((item) => {
              const active = item.id === current.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`min-h-12 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-bold transition-colors ${
                    active
                      ? 'border-[#2563EB] bg-[#0F172A] text-white'
                      : 'border-slate-200 bg-white text-[#0F172A] hover:border-[#2563EB]/60 hover:bg-slate-50'
                  }`}
                >
                  “{item.prompt}”
                </button>
              );
            })}
          </div>

          {/* 3-Column Visual Trace: Stage 3 -> Security Gate -> Stage 4B Reply */}
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {/* Stage 3 PostgreSQL Lookup */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2 text-[#2563EB]">
                <Database className="h-5 w-5" aria-hidden="true" />
                <span className="tabular-nums-mono text-xs font-bold uppercase">
                  Stage 3 · PostgreSQL Query
                </span>
              </div>
              <div className="mt-4 rounded-xl bg-[#0F172A] p-3.5 font-mono text-xs text-[#38BDF8] break-all">
                SELECT * FROM {current.sqlSource};
              </div>
              <p className="mt-3 text-xs text-slate-600">
                Indexed read-only warehouse lookup — never slows down your core ERP server.
              </p>
            </div>

            {/* Role Auth & Channel Router */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2 text-[#2563EB]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <span className="tabular-nums-mono text-xs font-bold uppercase">
                  Role Gate &amp; Router
                </span>
              </div>
              <div className="mt-4 space-y-2.5 text-xs">
                <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 font-semibold text-emerald-900">
                  <span>{current.role}</span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                </div>
                <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-slate-700">
                  <span>Channels</span>
                  <span className="font-bold text-[#0F172A]">{current.channels}</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-slate-700">
                  <span>Response Time</span>
                  <span className="tabular-nums-mono font-bold text-[#2563EB]">
                    {current.latency}
                  </span>
                </div>
              </div>
            </div>

            {/* Stage 4B Delivered Message */}
            <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-5 shadow-xs">
              <div className="flex items-center gap-2 text-[#1D4ED8]">
                <Smartphone className="h-5 w-5" aria-hidden="true" />
                <span className="tabular-nums-mono text-xs font-bold uppercase">
                  Stage 4B · Verified Output
                </span>
              </div>
              <div className="mt-4 space-y-2.5">
                <div className="ml-auto max-w-[85%] rounded-xl rounded-tr-none bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white">
                  {current.prompt}
                </div>
                <div className="max-w-[95%] rounded-xl rounded-tl-none border border-blue-200 bg-white px-3.5 py-3 text-xs sm:text-sm font-medium text-[#0F172A] shadow-xs">
                  {current.reply}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PipelineSubSiteShell>
  );
}
