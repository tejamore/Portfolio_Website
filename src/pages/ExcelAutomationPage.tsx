import { useEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { type SiteRoute } from '../components/ProposalHeader';
import {
  WorkflowDetailStrip,
  type DataProblemSolutionItem,
} from '../components/WorkflowDetailStrip';
import { SceneExcelAppsScript } from '../scenes/SceneExcelAppsScript';
import { Scene11NextStep } from '../scenes/Scene11NextStep';

interface ExcelAutomationPageProps {
  showTechnical: boolean;
  onNavigate: (route: SiteRoute) => void;
}

const EXCEL_WORKFLOW_ITEMS: DataProblemSolutionItem[] = [
  {
    number: '01',
    problem: 'Staff spend every morning merging tabs from 6+ Excel files',
    workflow:
      'Apps Script pulls approved ranges from daily dispatch, sales, and ledger sheets, validates data types, and builds one clean summary sheet.',
    outcome: 'Morning report compiled automatically before office opens',
    accent: 'amber',
  },
  {
    number: '02',
    problem: 'Accidental edits break VLOOKUP and summary formulas',
    workflow:
      'Input tabs are separated from protected calculation layers with schema checks, immutable daily snapshots, and error notifications.',
    outcome: 'Consistent numbers every day without broken #REF! cells',
    accent: 'green',
  },
  {
    number: '03',
    problem: 'Daily management digests & client notices go out late or get missed',
    workflow:
      'Time-driven Apps Script triggers convert live ranges into crisp PDF briefs and HTML tables, then mail Directors, Accounts, and Clients.',
    outcome: 'Reliable 08:30 AM executive mail + automated dispatch updates',
    accent: 'terracotta',
  },
  {
    number: '04',
    problem: 'No clear record of who received which report and when',
    workflow:
      'Every triggered email writes a timestamp, recipient group, PDF link, and delivery status directly back into an audit log tab.',
    outcome: 'Full visibility and zero guesswork on sent communications',
    accent: 'green',
  },
];

export function ExcelAutomationPage({
  showTechnical,
  onNavigate,
}: ExcelAutomationPageProps) {
  const auditSvgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = auditSvgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const line = svg.querySelector('[data-audit-line]');
      const pkt = svg.querySelector('[data-audit-pkt]');
      const steps = svg.querySelectorAll('[data-audit-step]');
      const logRows = svg.querySelectorAll('[data-audit-row]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: svg,
          start: 'top 78%',
          end: 'center 40%',
          scrub: 0.75,
        },
      });

      tl.fromTo(
        line,
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 1, ease: 'none' },
        0
      )
        .fromTo(pkt, { x: 0 }, { x: 640, duration: 1, ease: 'none' }, 0)
        .fromTo(
          steps,
          { y: 12, opacity: 0.3 },
          { y: 0, opacity: 1, stagger: 0.2, duration: 0.35, ease: 'power2.out' },
          0.08
        )
        .fromTo(
          logRows,
          { x: -10, opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.14, duration: 0.3, ease: 'power2.out' },
          0.45
        );
    }, auditSvgRef);

    return () => ctx.revert();
  }, []);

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
              <p className="tabular-nums-mono text-[11px] font-semibold text-[#B45309]">
                SUB-SITE 02 · EXCEL &amp; APPS SCRIPT AUTOMATION
              </p>
              <p className="text-xs text-[#526058]">
                Automated spreadsheet reporting, PDF briefs &amp; scheduled mail delivery
              </p>
            </div>
          </div>

          <span className="tabular-nums-mono text-xs text-[#6B766F]">
            Sample data · Hands-free scroll animation
          </span>
        </div>
      </div>

      {/* Primary Scroll-Scrubbed Visual: Excel/Sheets -> Apps Script -> Auto Mail */}
      <SceneExcelAppsScript showTechnical={showTechnical} presentationMode={false} />

      {/* Secondary Visual: Sheet Hygiene, Formula Lock & Mail Delivery Audit */}
      <section className="border-b border-[#DFD7C8] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 xl:pr-44">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#B45309]">
                Sheet Hygiene &amp; Delivery Log
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#18221D]">
                Validated sheets, locked formulas, logged mails.
              </h2>
            </div>
            <span className="tabular-nums-mono text-xs text-[#6B766F]">Sample data</span>
          </div>

          <div className="mt-6 rounded-2xl border border-[#DFD7C8] bg-white p-3 sm:p-5">
            <svg
              ref={auditSvgRef}
              viewBox="0 0 840 310"
              fill="none"
              role="img"
              aria-label="Scroll-animated diagram showing raw multi-tab spreadsheets moving through validation and formula protection into scheduled mail sending and an automated delivery audit log"
              className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
            >
              {/* Conveyor line */}
              <line x1="90" y1="88" x2="730" y2="88" stroke="#DFD7C8" strokeWidth="3" />
              <line
                data-audit-line
                x1="90"
                y1="88"
                x2="730"
                y2="88"
                stroke="#D97706"
                strokeWidth="3"
              />

              {/* 4 Pipeline Stations */}
              {[
                { x: 24, code: 'STEP 01', title: 'Multi-Tab Input', sub: 'Excel / Google Sheets', fill: '#FFFFFF', stroke: '#C5BBA8' },
                { x: 226, code: 'STEP 02', title: 'Validate & Lock', sub: 'Zero broken formulas', fill: '#E8F1EC', stroke: '#1B5E3C' },
                { x: 428, code: 'STEP 03', title: 'Apps Script Mail', sub: 'PDF + HTML summary', fill: '#FEF3C7', stroke: '#D97706' },
                { x: 630, code: 'STEP 04', title: 'Audit Written', sub: 'Timestamp & status', fill: '#F9ECE6', stroke: '#C25934' },
              ].map((s) => (
                <g key={s.code} data-audit-step transform={`translate(${s.x}, 42)`}>
                  <rect width="186" height="92" rx="11" fill={s.fill} stroke={s.stroke} strokeWidth="1.6" />
                  <text x="14" y="25" fill="#526058" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    {s.code}
                  </text>
                  <text x="14" y="49" fill="#18221D" fontSize="13.5" fontWeight="700">
                    {s.title}
                  </text>
                  <text x="14" y="70" fill="#526058" fontSize="10.5">
                    {s.sub}
                  </text>
                </g>
              ))}

              {/* Traveling glowing packet */}
              <g data-audit-pkt className="packet-glow">
                <circle cx="90" cy="88" r="11" fill="#C25934" fillOpacity="0.22" />
                <circle cx="90" cy="88" r="5" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.6" />
              </g>

              {/* Live Audit Sheet Preview at Bottom */}
              <g transform="translate(24, 158)">
                <rect width="792" height="130" rx="11" fill="#18221D" />
                <text x="18" y="26" fill="#FDE68A" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                  AUTO-MAIL DELIVERY LOG TAB (SAMPLE DATA)
                </text>

                {[
                  { y: 42, time: '08:30:04', report: 'Director Morning Brief.pdf', to: 'Management Group', status: 'SENT' },
                  { y: 70, time: '08:30:11', report: 'Pending Challan & Dispatch.pdf', to: 'Plant & Accounts', status: 'SENT' },
                  { y: 98, time: '08:30:18', report: 'Overdue Payment Reminders', to: '6 Client Contacts', status: 'LOGGED' },
                ].map((row) => (
                  <g key={row.time} data-audit-row transform={`translate(18, ${row.y})`}>
                    <rect width="756" height="22" rx="4" fill="#23312A" />
                    <text x="12" y="15" fill="#B8D4C5" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                      {row.time}
                    </text>
                    <text x="108" y="15" fill="#FFFFFF" fontSize="10.5" fontWeight="600">
                      {row.report}
                    </text>
                    <text x="410" y="15" fill="#CBD5CE" fontSize="10">
                      {row.to}
                    </text>
                    <text x="688" y="15" fill="#6EE7B7" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                      {row.status}
                    </text>
                  </g>
                ))}
              </g>
            </svg>

            {showTechnical && (
              <p className="mt-3 rounded-lg border border-[#EFEAE0] bg-[#FAF8F3] px-3.5 py-2.5 tabular-nums-mono text-xs text-[#3D4A43]">
                IT Specs: Runs inside your own Google Workspace Apps Script project via time-driven triggers (`ScriptApp.newTrigger`) using `GmailApp.sendEmail` + `SpreadsheetApp` protected ranges. No third-party SaaS holds your sheets.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Workflow Details */}
      <WorkflowDetailStrip
        sectionLabel="Excel Automation Workflow Details"
        heading="How we eliminate repetitive spreadsheet work."
        items={EXCEL_WORKFLOW_ITEMS}
      />

      <div id="book-discovery">
        <Scene11NextStep
          showTechnical={showTechnical}
          presentationMode={false}
          defaultOffering="Excel & Apps Script Mail"
        />
      </div>
    </div>
  );
}
