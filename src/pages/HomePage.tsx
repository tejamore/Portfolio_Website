import {
  ArrowRight,
  Building2,
  Database,
  FileSpreadsheet,
  Globe,
  MessageSquare,
  Workflow,
} from 'lucide-react';
import { ErpPipelineHero } from '../components/ErpPipelineHero';
import {
  DiscoveryFooterCta,
  FourWeekDeliveryStrip,
} from '../components/PipelineSubSiteShell';
import { type SiteRoute } from '../components/ProposalHeader';

interface HomePageProps {
  showTechnical: boolean;
  onNavigate: (route: SiteRoute) => void;
}

const SOLUTION_MODULES: {
  num: string;
  route: Exclude<SiteRoute, 'home'>;
  title: string;
  subtitle: string;
  stagePath: string;
  stages: string[];
  icon: typeof Building2;
}[] = [
  {
    num: '01',
    route: 'erp-wrapper',
    title: 'ERP Wrapper · Property & Manufacturing',
    subtitle: 'Enquiry → 48h Flat Lock → Cost Sheet → Handover, plus SO → Delivery Challan.',
    stagePath: 'Stages 1 → 4B',
    stages: ['ERP Server', 'Python ETL', 'PostgreSQL', 'BI + Alerts'],
    icon: Building2,
  },
  {
    num: '02',
    route: 'excel-automation',
    title: 'Excel & 08:30 AM Auto Mail',
    subtitle: 'Consolidate daily office sheets & ERP CSVs into scheduled PDF executive briefs.',
    stagePath: 'Stages 1 → 4B',
    stages: ['Excel / Sheets', 'Apps Script', 'PostgreSQL', '08:30 AM Mail'],
    icon: FileSpreadsheet,
  },
  {
    num: '03',
    route: 'chatbot',
    title: 'Alerting & WhatsApp Ops Bot',
    subtitle: 'Role-gated answers on flat dues, free plots, SO status & low stock in 1.1s.',
    stagePath: 'Stages 3 → 4B',
    stages: ['PostgreSQL', 'Role Gate', 'WhatsApp', 'Email / SMS'],
    icon: MessageSquare,
  },
  {
    num: '04',
    route: 'web-cloud',
    title: 'Web Portals & Managed Cloud',
    subtitle: 'Fast buyer portals, live unit views & SSL cloud hosting on your own domain.',
    stagePath: 'Stages 3 → 4A',
    stages: ['PostgreSQL', 'Cloud SSL', 'Web Portal', 'Lead Alerts'],
    icon: Globe,
  },
  {
    num: '05',
    route: 'custom-automation',
    title: 'Custom ETL & Business Rules',
    subtitle: 'Connect any Stage 1 source through Python & PostgreSQL to any Stage 4 output.',
    stagePath: 'Stages 1 → 4A/B',
    stages: ['Any Source', 'Python ETL', 'PostgreSQL', 'BI / Alerts'],
    icon: Workflow,
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* Hero: Exact 4-Stage ERP Architecture Diagram (Interactive + Animated) */}
      <ErpPipelineHero onNavigate={onNavigate} />

      {/* 5 Workflow Modules Built on the Same 4-Stage Pipeline */}
      <section
        id="solutions"
        aria-label="Automation workflows built on the 4-stage pipeline"
        className="border-b border-slate-200 bg-[#F8FAFC] py-10 sm:py-14"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="tabular-nums-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                5 Live Blueprints · Same 4-Stage Engine
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                Pick a workflow to inspect every stage.
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">
              <Database className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              <span>0% Core ERP Modification</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SOLUTION_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <button
                  key={mod.route}
                  type="button"
                  onClick={() => onNavigate(mod.route)}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:shadow-md focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="tabular-nums-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {mod.num} · {mod.stagePath}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-[#0F172A] group-hover:text-[#2563EB]">
                      {mod.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {mod.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-3.5">
                    {/* Mini 4-stage pipeline breadcrumb */}
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                      {mod.stages.map((st, idx) => (
                        <span key={st} className="inline-flex items-center gap-1">
                          <span
                            className={`rounded-md px-1.5 py-0.5 ${
                              idx === 3
                                ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {st}
                          </span>
                          {idx < mod.stages.length - 1 && (
                            <span className="text-slate-400" aria-hidden="true">
                              →
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3 flex items-center justify-between text-xs font-bold text-[#0F172A] group-hover:text-[#2563EB]">
                      <span>Open Interactive Flow</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Week Implementation Track */}
      <FourWeekDeliveryStrip />

      {/* Direct Discovery Chat CTA */}
      <DiscoveryFooterCta />
    </div>
  );
}
