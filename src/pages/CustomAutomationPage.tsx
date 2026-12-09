import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { filmAudio } from '../lib/filmAudio';
import { type SiteRoute } from '../components/ProposalHeader';
import { CinemaSubSiteShell } from '../components/CinemaWorkflowShowcase';

interface CustomAutomationPageProps {
  showTechnical: boolean;
  onNavigate: (route: SiteRoute) => void;
}

const INPUT_SOURCES = [
  { id: 'erp', label: 'Tally / Legacy ERP', tag: 'Read-only tables' },
  { id: 'excel', label: 'Excel / Sheets', tag: 'Multi-tab files' },
  { id: 'whatsapp', label: 'WhatsApp / Mail', tag: 'Field approvals' },
  { id: 'web', label: 'Website / Forms', tag: 'Live enquiries' },
];

const OUTPUT_ACTIONS = [
  { id: 'dashboard', label: 'Live Dashboard', tag: 'KPIs & Tower Maps' },
  { id: 'pdf-mail', label: 'Auto PDF & Mail', tag: 'Quotes & 08:30 Briefs' },
  { id: 'alerts', label: 'WhatsApp Bot', tag: 'Overdue & Status' },
  { id: 'approval', label: 'Audit & Sign-Off', tag: 'Role-checked logs' },
];

export function CustomAutomationPage({ onNavigate }: CustomAutomationPageProps) {
  const [selectedInput, setSelectedInput] = useState(INPUT_SOURCES[0]);
  const [selectedOutput, setSelectedOutput] = useState(OUTPUT_ACTIONS[0]);

  return (
    <CinemaSubSiteShell
      indexCode="05 · CUSTOM AUTOMATION"
      title="Built around your exact rules."
      tagline="Pick where your data lives today and what you want running on autopilot."
      defaultOffering="Custom Automation"
      onNavigate={onNavigate}
    >
      <section className="border-b border-white/10 py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-white/15 bg-[radial-gradient(circle_at_50%_20%,rgba(249,115,22,0.14),rgba(11,18,14,0.98)_74%)] p-4 sm:p-6">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-center">
              {/* Source Picker */}
              <div className="space-y-2 lg:col-span-4">
                <span className="tabular-nums-mono block text-[11px] font-bold uppercase tracking-widest text-[#6EE7B7]">
                  01 · Data Source
                </span>
                {INPUT_SOURCES.map((src) => {
                  const active = src.id === selectedInput.id;
                  return (
                    <button
                      key={src.id}
                      type="button"
                      onClick={() => {
                        filmAudio.playClick();
                        setSelectedInput(src);
                      }}
                      className={`flex min-h-14 w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left transition-all ${
                        active
                          ? 'border-white bg-white text-[#070C09]'
                          : 'border-white/10 bg-[#0D1511] text-[#D2E0D8] hover:border-white/30'
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-bold">{src.label}</span>
                      <span
                        className={`tabular-nums-mono text-[10px] ${
                          active ? 'text-[#1B5E3C]' : 'text-[#8CA698]'
                        }`}
                      >
                        {src.tag}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Center Animated Bridge */}
              <div className="flex flex-col items-center justify-center rounded-2xl border border-[#F97316]/40 bg-[#0B120E] p-6 text-center lg:col-span-4">
                <Sparkles className="h-6 w-6 text-[#FDE68A]" aria-hidden="true" />
                <span className="mt-2 tabular-nums-mono text-[10px] font-bold uppercase tracking-widest text-[#6EE7B7]">
                  Nhurdel Custom Engine
                </span>
                <p className="mt-3 font-display text-lg font-bold text-white">
                  {selectedInput.label}
                </p>
                <ArrowRight className="my-2.5 h-5 w-5 rotate-90 text-[#F97316]" aria-hidden="true" />
                <p className="font-display text-lg font-bold text-[#FDE68A]">
                  {selectedOutput.label}
                </p>
                <span className="mt-3 tabular-nums-mono text-[11px] font-bold text-[#6EE7B7]">
                  Live in 4 Weeks ✓
                </span>
              </div>

              {/* Output Picker */}
              <div className="space-y-2 lg:col-span-4">
                <span className="tabular-nums-mono block text-[11px] font-bold uppercase tracking-widest text-[#FDE68A]">
                  02 · Auto Output
                </span>
                {OUTPUT_ACTIONS.map((out) => {
                  const active = out.id === selectedOutput.id;
                  return (
                    <button
                      key={out.id}
                      type="button"
                      onClick={() => {
                        filmAudio.playClick();
                        setSelectedOutput(out);
                      }}
                      className={`flex min-h-14 w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left transition-all ${
                        active
                          ? 'border-[#6EE7B7] bg-[#1B5E3C] text-white'
                          : 'border-white/10 bg-[#0D1511] text-[#D2E0D8] hover:border-white/30'
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-bold">{out.label}</span>
                      <span
                        className={`tabular-nums-mono text-[10px] ${
                          active ? 'text-[#FDE68A]' : 'text-[#8CA698]'
                        }`}
                      >
                        {out.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </CinemaSubSiteShell>
  );
}
