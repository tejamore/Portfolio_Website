import { useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { type SiteRoute } from '../components/ProposalHeader';
import {
  WorkflowDetailStrip,
  type DataProblemSolutionItem,
} from '../components/WorkflowDetailStrip';
import { SceneCustomAutomation } from '../scenes/SceneCustomAutomation';
import { Scene11NextStep } from '../scenes/Scene11NextStep';

interface CustomAutomationPageProps {
  showTechnical: boolean;
  onNavigate: (route: SiteRoute) => void;
}

const INPUT_SOURCES = [
  { id: 'erp', label: 'Tally / Legacy ERP', detail: 'Read-only local tables & vouchers' },
  { id: 'excel', label: 'Excel / Google Sheets', detail: 'Multi-tab office workbooks' },
  { id: 'whatsapp', label: 'WhatsApp / Email', detail: 'Field photos, requests & approvals' },
  { id: 'web', label: 'Website / Forms', detail: 'Customer bookings & enquiries' },
];

const OUTPUT_ACTIONS = [
  { id: 'dashboard', label: 'Custom Live Dashboard', detail: 'Real-time management KPIs & maps' },
  { id: 'pdf-mail', label: 'Auto PDF & Mailer', detail: 'Quotes, challans & 08:30 AM briefs' },
  { id: 'alerts', label: 'WhatsApp Alerts & Bot', detail: 'Instant overdue & approval pings' },
  { id: 'approval', label: 'Approval & Audit Trail', detail: 'Role-checked sign-offs logged live' },
];

const CUSTOM_WORKFLOW_ITEMS: DataProblemSolutionItem[] = [
  {
    number: '01',
    problem: 'Off-the-shelf software never matches how your office actually works',
    workflow:
      'We shadow your team first—mapping your real registers, pricing rules, and approvals—then engineer software around your exact workflow.',
    outcome: 'Automation that fits your business instead of forcing new habits',
    accent: 'green',
  },
  {
    number: '02',
    problem: 'Work slows down during handoffs between sales, stores, and accounts',
    workflow:
      'Custom triggers connect departments automatically: once an order, consent, or invoice updates, the next person receives exact action details.',
    outcome: 'Smooth end-to-end handoffs with zero manual follow-up chasing',
    accent: 'amber',
  },
  {
    number: '03',
    problem: 'Staff spend hours generating repetitive quotes, challans, and notices',
    workflow:
      'One-click or scheduled document pipelines transform live data into branded PDFs and dispatch them via email or WhatsApp automatically.',
    outcome: 'Consistent error-free documents sent in seconds',
    accent: 'terracotta',
  },
  {
    number: '04',
    problem: 'You need multiple tools—ERP, Excel, Chat & Web—working as one',
    workflow:
      'We build clean custom bridges linking your local ERP, cloud sheets, website forms, and WhatsApp alerts into one unified automation layer.',
    outcome: 'One cohesive system delivered within 4 weeks',
    accent: 'green',
  },
];

export function CustomAutomationPage({
  showTechnical,
  onNavigate,
}: CustomAutomationPageProps) {
  const [selectedInput, setSelectedInput] = useState(INPUT_SOURCES[0]);
  const [selectedOutput, setSelectedOutput] = useState(OUTPUT_ACTIONS[0]);

  return (
    <div>
      {/* Sub-site orientation bar */}
      <div className="border-b border-[#DFD7C8] bg-[#FFFFFF]/80">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8 xl:pr-44">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#DFD7C8] bg-[#F8F5EE] px-3 py-1.5 text-xs font-medium text-[#18221D] transition-colors hover:bg-[#EFEAE0] focus-visible:outline-2 focus-visible:outline-[#1B5E3C]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Overview</span>
            </button>
            <div>
              <p className="tabular-nums-mono text-[11px] font-semibold text-[#C25934]">
                SUB-SITE 05 · CUSTOM AUTOMATION
              </p>
              <p className="text-xs text-[#526058]">
                Built around your exact requirements, workflows &amp; business needs
              </p>
            </div>
          </div>

          <span className="tabular-nums-mono text-xs text-[#6B766F]">
            4-Week Delivery · Tailored Engineering
          </span>
        </div>
      </div>

      {/* Primary Scroll-Scrubbed Visual: Understand -> Design -> Build -> Live */}
      <SceneCustomAutomation showTechnical={showTechnical} presentationMode={false} />

      {/* Interactive Custom Workflow Builder Preview */}
      <section className="border-b border-[#D8CEBC] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 xl:pr-44">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="tabular-nums-mono text-xs font-bold uppercase tracking-widest text-[#1B5E3C]">
                Interactive Custom Workflow Preview
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141D18]">
                Pick your source and desired outcome.
              </h2>
            </div>
            <span className="tabular-nums-mono text-xs text-[#6B766F]">
              Sample blueprint
            </span>
          </div>

          <div className="blueprint-stage mt-6 rounded-2xl border-2 border-[#141D18]/15 bg-white p-4 sm:p-6">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-center">
              {/* Step 1: Pick Your Current Data Source */}
              <div className="space-y-2 lg:col-span-4">
                <p className="tabular-nums-mono text-[11px] font-bold uppercase tracking-wider text-[#526058]">
                  01 · Where your data lives today
                </p>
                {INPUT_SOURCES.map((src) => {
                  const active = src.id === selectedInput.id;
                  return (
                    <button
                      key={src.id}
                      type="button"
                      onClick={() => setSelectedInput(src)}
                      className={`w-full rounded-xl border p-3 text-left transition-all duration-200 ${
                        active
                          ? 'border-[#141D18] bg-[#141D18] text-white shadow-md'
                          : 'border-[#DFD7C8] bg-[#FAF8F3] text-[#141D18] hover:border-[#1B5E3C]'
                      }`}
                    >
                      <p className="text-xs font-bold">{src.label}</p>
                      <p
                        className={`mt-0.5 text-[11px] ${
                          active ? 'text-[#B8D4C5]' : 'text-[#526058]'
                        }`}
                      >
                        {src.detail}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Center Live Custom Bridge Visual */}
              <div className="flex flex-col items-center justify-center rounded-xl border border-[#141D18] bg-[#141D18] p-5 text-center text-white lg:col-span-4">
                <Sparkles className="h-6 w-6 text-[#FDE68A]" aria-hidden="true" />
                <p className="mt-2 tabular-nums-mono text-[10px] font-bold uppercase tracking-wider text-[#6EE7B7]">
                  Nhurdel Custom Rule Engine
                </p>
                <p className="mt-2 font-display text-base font-bold">
                  {selectedInput.label}
                </p>
                <ArrowRight className="my-2 h-4 w-4 rotate-90 text-[#C25934]" aria-hidden="true" />
                <p className="font-display text-base font-bold text-[#FDE68A]">
                  {selectedOutput.label}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#C7D6CE]">
                  We study your exact rules, approvals, and edge cases so this flow runs automatically every day.
                </p>
              </div>

              {/* Step 2: Pick Desired Automated Outcome */}
              <div className="space-y-2 lg:col-span-4">
                <p className="tabular-nums-mono text-[11px] font-bold uppercase tracking-wider text-[#526058]">
                  02 · What you want automated
                </p>
                {OUTPUT_ACTIONS.map((out) => {
                  const active = out.id === selectedOutput.id;
                  return (
                    <button
                      key={out.id}
                      type="button"
                      onClick={() => setSelectedOutput(out)}
                      className={`w-full rounded-xl border p-3 text-left transition-all duration-200 ${
                        active
                          ? 'border-[#1B5E3C] bg-[#1B5E3C] text-white shadow-md'
                          : 'border-[#DFD7C8] bg-[#FAF8F3] text-[#141D18] hover:border-[#C25934]'
                      }`}
                    >
                      <p className="text-xs font-bold">{out.label}</p>
                      <p
                        className={`mt-0.5 text-[11px] ${
                          active ? 'text-[#E8F1EC]' : 'text-[#526058]'
                        }`}
                      >
                        {out.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Problem-Solution Ledger */}
      <WorkflowDetailStrip
        sectionLabel="Custom Automation Workflow Details"
        heading="We understand your business first, then automate it cleanly."
        items={CUSTOM_WORKFLOW_ITEMS}
      />

      <div id="book-discovery">
        <Scene11NextStep
          showTechnical={showTechnical}
          presentationMode={false}
          defaultOffering="Custom Automation"
        />
      </div>
    </div>
  );
}
