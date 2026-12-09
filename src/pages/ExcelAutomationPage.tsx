import { type SiteRoute } from '../components/ProposalHeader';
import {
  CinemaInteractivePipeline,
  CinemaSubSiteShell,
  type CinemaStep,
} from '../components/CinemaWorkflowShowcase';

interface ExcelAutomationPageProps {
  showTechnical: boolean;
  onNavigate: (route: SiteRoute) => void;
}

const EXCEL_STEPS: CinemaStep[] = [
  {
    num: '01',
    label: '6 Sheets Collected',
    source: 'Sales · Accounts · Site',
    engine: 'Formula Guard',
    output: '0 Broken Cells',
    accent: '#6EE7B7',
  },
  {
    num: '02',
    label: '08:30 AM Trigger',
    source: 'Apps Script Clock',
    engine: 'Auto Merge & Clean',
    output: 'Summary Table Ready',
    accent: '#FDE68A',
  },
  {
    num: '03',
    label: 'PDF & HTML Brief',
    source: 'KPI + Overdue Rows',
    engine: 'Branded Formatter',
    output: 'Director PDF Built',
    accent: '#F59E0B',
  },
  {
    num: '04',
    label: 'Auto Dispatched',
    source: 'Recipient Rules',
    engine: 'Mail + Audit Log',
    output: '14 Mails Delivered ✓',
    accent: '#10B981',
  },
];

export function ExcelAutomationPage({ onNavigate }: ExcelAutomationPageProps) {
  return (
    <CinemaSubSiteShell
      indexCode="02 · EXCEL & MAIL"
      title="08:30 AM auto-mail."
      tagline="Turn scattered Excel sheets into locked daily PDF briefs without copy-paste."
      defaultOffering="Excel & Apps Script Mail"
      onNavigate={onNavigate}
    >
      <CinemaInteractivePipeline
        sectionCode="01 · Daily Automated Mailer"
        headline="Sheets in. Director PDF out at 08:30 AM."
        steps={EXCEL_STEPS}
        renderVisual={(idx, step) => (
          <svg
            viewBox="0 0 840 250"
            fill="none"
            role="img"
            aria-label="Animated Excel and Google Apps Script 08:30 AM automated mailer"
            className="h-auto w-full"
          >
            <path d="M0 125 H840" stroke="#18241E" strokeWidth="1" />
            <line x1="230" y1="125" x2="345" y2="125" stroke="#6EE7B7" strokeWidth="3" strokeDasharray="7 6" />
            <line x1="495" y1="125" x2="610" y2="125" stroke={step.accent} strokeWidth="3" strokeDasharray="7 6" />

            {/* Left: Sheets Stack */}
            <g transform="translate(40, 36)">
              <rect width="190" height="178" rx="16" fill="#111C16" stroke={idx === 0 ? '#6EE7B7' : '#2C4236'} strokeWidth="2" />
              <rect width="190" height="36" rx="16" fill="#1B5E3C" />
              <text x="95" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                XLSX / SHEETS
              </text>
              {[54, 92, 130].map((y) => (
                <g key={y} transform={`translate(18, ${y})`}>
                  <rect width="46" height="24" rx="5" fill="#1B5E3C" fillOpacity="0.45" />
                  <rect x="52" width="48" height="24" rx="5" fill="#1F3027" />
                  <rect x="106" width="48" height="24" rx="5" fill="#F59E0B" fillOpacity="0.35" />
                </g>
              ))}
            </g>

            {/* Center: 08:30 AM Apps Script Core */}
            <g transform="translate(420, 125)">
              <circle r="76" fill="#0E1B14" stroke={step.accent} strokeWidth="2.6" />
              <circle r="58" stroke="#FDE68A" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="9 7" />
              <circle r="40" fill={idx >= 1 ? '#D97706' : '#1B5E3C'} />
              <text x="0" y="-2" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                08:30
              </text>
              <text x="0" y="16" textAnchor="middle" fill="#070C09" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                AM AUTO
              </text>
            </g>

            {/* Right: Inbox Delivered */}
            <g transform="translate(610, 36)">
              <rect width="190" height="178" rx="16" fill="#1A1511" stroke={idx >= 2 ? '#F97316' : '#3B3027'} strokeWidth="2" />
              <rect width="190" height="36" rx="16" fill="#C25934" />
              <text x="95" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                AUTO MAIL
              </text>
              <rect x="28" y="56" width="134" height="78" rx="12" fill="#0E1310" stroke="#F97316" strokeWidth="2" />
              <path d="M32 62 L95 102 L158 62" stroke="#FDE68A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              {idx === 3 && (
                <>
                  <circle cx="156" cy="58" r="15" fill="#10B981" />
                  <path d="M149 58 L154 63 L163 53" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </>
              )}
              <text x="95" y="158" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                {step.output}
              </text>
            </g>
          </svg>
        )}
      />
    </CinemaSubSiteShell>
  );
}
