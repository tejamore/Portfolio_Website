import { useState } from 'react';
import { ArrowRight, Database, MessageCircle } from 'lucide-react';
import { PipelineSubSiteShell } from '../components/PipelineSubSiteShell';
import { type SiteRoute } from '../components/ProposalHeader';
import { useDiscoveryChat } from '../lib/discoveryChatContext';

interface CustomAutomationPageProps {
  showTechnical: boolean;
  onNavigate: (route: SiteRoute) => void;
}

const STAGE1_SOURCES = [
  'In-House ERP Server',
  'Tally Prime / Busy',
  'Excel & Google Sheets',
  'Biometric / Machine Logs',
  'PDF Invoices & Vouchers',
] as const;

const STAGE4_OUTPUTS = [
  'Metabase / Power BI',
  'WhatsApp & SMS Alerts',
  '08:30 AM Auto PDF Mail',
  'Live Customer Web Portal',
  'Slack & Approval Bot',
] as const;

export function CustomAutomationPage({ onNavigate }: CustomAutomationPageProps) {
  const [source, setSource] = useState<(typeof STAGE1_SOURCES)[number]>(
    STAGE1_SOURCES[0]
  );
  const [output, setOutput] = useState<(typeof STAGE4_OUTPUTS)[number]>(
    STAGE4_OUTPUTS[1]
  );
  const { openDiscoveryChat } = useDiscoveryChat();

  return (
    <PipelineSubSiteShell
      stageBadge="Stage 1 → Stage 4A/4B · Custom ETL"
      title="Custom ETL & Workflow Builder"
      subtitle="Pick your Stage 1 source and Stage 4 destination to preview your tailored Python + PostgreSQL bridge."
      defaultOffering="Custom Automation"
      onNavigate={onNavigate}
    >
      <section className="border-b border-slate-200 py-8 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
            {/* Column 1: Stage 1 Source */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-4">
              <p className="tabular-nums-mono text-xs font-bold uppercase text-[#2563EB]">
                Stage 1 · Pick Your Source
              </p>
              <div className="mt-3 flex flex-col gap-2">
                {STAGE1_SOURCES.map((item) => {
                  const active = item === source;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSource(item)}
                      className={`min-h-11 rounded-xl border px-3.5 py-2 text-left text-xs sm:text-sm font-semibold transition-colors ${
                        active
                          ? 'border-[#2563EB] bg-[#0F172A] text-white'
                          : 'border-slate-200 bg-[#F8FAFC] text-[#0F172A] hover:border-[#2563EB]/60'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Column 2: Stage 2 & 3 Bridge */}
            <div className="flex flex-col justify-between rounded-2xl border-2 border-[#2563EB] bg-[#0F172A] p-5 text-white shadow-md lg:col-span-4">
              <div>
                <div className="flex items-center gap-2 text-[#38BDF8]">
                  <Database className="h-5 w-5" aria-hidden="true" />
                  <span className="tabular-nums-mono text-xs font-bold uppercase">
                    Stage 2–3 · Nhurdel Bridge
                  </span>
                </div>
                <h2 className="mt-3 font-display text-xl font-bold leading-snug">
                  Python ETL Engine + PostgreSQL Warehouse
                </h2>

                <div className="mt-4 space-y-2.5 text-xs">
                  <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3">
                    <span className="tabular-nums-mono block text-[10px] uppercase text-slate-400">
                      Reads From
                    </span>
                    <span className="mt-0.5 block font-bold text-white">{source}</span>
                  </div>
                  <div className="flex justify-center text-[#38BDF8]" aria-hidden="true">
                    <ArrowRight className="h-4 w-4 rotate-90" />
                  </div>
                  <div className="rounded-xl border border-[#2563EB] bg-[#172554] p-3">
                    <span className="tabular-nums-mono block text-[10px] uppercase text-[#93C5FD]">
                      Delivers To
                    </span>
                    <span className="mt-0.5 block font-bold text-white">{output}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openDiscoveryChat('Custom Automation')}
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Request This Pipeline</span>
              </button>
            </div>

            {/* Column 3: Stage 4 Output */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-4">
              <p className="tabular-nums-mono text-xs font-bold uppercase text-[#2563EB]">
                Stage 4A/4B · Pick Output
              </p>
              <div className="mt-3 flex flex-col gap-2">
                {STAGE4_OUTPUTS.map((item) => {
                  const active = item === output;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setOutput(item)}
                      className={`min-h-11 rounded-xl border px-3.5 py-2 text-left text-xs sm:text-sm font-semibold transition-colors ${
                        active
                          ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]'
                          : 'border-slate-200 bg-[#F8FAFC] text-[#0F172A] hover:border-[#2563EB]/60'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PipelineSubSiteShell>
  );
}
