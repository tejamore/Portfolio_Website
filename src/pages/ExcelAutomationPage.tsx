import {
  InteractiveStageRunner,
  PipelineSubSiteShell,
  type PipelineStep,
} from '../components/PipelineSubSiteShell';
import { type SiteRoute } from '../components/ProposalHeader';

interface ExcelAutomationPageProps {
  showTechnical: boolean;
  onNavigate: (route: SiteRoute) => void;
}

const EXCEL_STEPS: PipelineStep[] = [
  {
    num: '01',
    stageTag: 'Stage 1',
    label: 'Collect Sheets',
    source: 'Sales, Store & Accounts Excel',
    engine: 'Read-Only Folder & ERP CSV Pull',
    output: 'Zero Copy-Paste Work',
  },
  {
    num: '02',
    stageTag: 'Stage 2',
    label: '08:29 AM Clean',
    source: 'Raw Multi-Tab Workbooks',
    engine: 'Python / Apps Script Validator',
    output: 'Duplicate & Formula Check ✓',
  },
  {
    num: '03',
    stageTag: 'Stage 3',
    label: 'Archive History',
    source: 'Verified Daily KPIs',
    engine: 'PostgreSQL Snapshot Table',
    output: 'Trend Comparison Ready',
  },
  {
    num: '04',
    stageTag: 'Stage 4A + 4B',
    label: '08:30 AM Mail',
    source: 'Branded PDF + BI Link',
    engine: 'SMTP & WhatsApp Scheduler',
    output: 'Directors Inbox at 08:30 AM',
  },
];

function ExcelStageVisual({ activeIdx }: { activeIdx: number }) {
  const boxes = [
    { x: 24, tag: 'STAGE 1', title: 'Office Sheets', line1: 'Sales.xlsx', line2: 'ERP_Export.csv' },
    { x: 238, tag: 'STAGE 2', title: '08:29 AM ETL', line1: 'Python / Script', line2: 'Clean & Validate' },
    { x: 452, tag: 'STAGE 3', title: 'PostgreSQL', line1: 'Daily Snapshot', line2: 'WoW History' },
    { x: 666, tag: 'STAGE 4B', title: '08:30 AM Mail', line1: 'PDF + KPI Brief', line2: 'Email + WhatsApp' },
  ];

  return (
    <svg
      viewBox="0 0 880 220"
      fill="none"
      role="img"
      aria-label="Excel and 08:30 AM automated email pipeline diagram"
      className="h-auto w-full"
    >
      {boxes.map((b, idx) => {
        const active = idx === activeIdx;
        const done = idx < activeIdx;
        return (
          <g key={b.tag}>
            {idx > 0 && (
              <>
                <line
                  x1={b.x - 24}
                  y1="112"
                  x2={b.x - 4}
                  y2="112"
                  stroke={idx <= activeIdx ? '#2563EB' : '#94A3B8'}
                  strokeWidth="2.6"
                />
                <path
                  d={`M${b.x - 10} 106 L${b.x - 2} 112 L${b.x - 10} 118`}
                  stroke={idx <= activeIdx ? '#2563EB' : '#94A3B8'}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            )}

            <rect
              x={b.x}
              y="32"
              width="190"
              height="160"
              rx="16"
              fill={active ? '#0F172A' : done ? '#EFF6FF' : '#FFFFFF'}
              stroke={active ? '#2563EB' : done ? '#3B82F6' : '#CBD5E1'}
              strokeWidth={active ? 2.4 : 1.6}
            />
            <text
              x={b.x + 95}
              y="62"
              textAnchor="middle"
              fill={active ? '#38BDF8' : '#2563EB'}
              fontSize="10"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
            >
              {b.tag}
            </text>
            <text
              x={b.x + 95}
              y="90"
              textAnchor="middle"
              fill={active ? '#FFFFFF' : '#0F172A'}
              fontSize="16"
              fontWeight="700"
              fontFamily="Space Grotesk, sans-serif"
            >
              {b.title}
            </text>
            <rect
              x={b.x + 22}
              y="108"
              width="146"
              height="26"
              rx="6"
              fill={active ? '#1E293B' : '#F8FAFC'}
              stroke={active ? '#334155' : '#E2E8F0'}
            />
            <text
              x={b.x + 95}
              y="125"
              textAnchor="middle"
              fill={active ? '#E2E8F0' : '#334155'}
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {b.line1}
            </text>
            <text
              x={b.x + 95}
              y="162"
              textAnchor="middle"
              fill={active ? '#93C5FD' : '#64748B'}
              fontSize="11"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
            >
              {b.line2}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function ExcelAutomationPage({ onNavigate }: ExcelAutomationPageProps) {
  return (
    <PipelineSubSiteShell
      stageBadge="Stage 1 → Stage 4B · Excel & Auto Mail"
      title="Excel & 08:30 AM Auto Mail"
      subtitle="Eliminate manual morning report merging. Scheduled ETL builds locked summaries and emails directors automatically."
      defaultOffering="Excel & Apps Script Mail"
      onNavigate={onNavigate}
    >
      <InteractiveStageRunner
        kicker="Automated Morning Reporting Pipeline"
        heading="Scattered Excel Files → 08:30 AM Executive PDF"
        steps={EXCEL_STEPS}
        renderVisual={(idx) => <ExcelStageVisual activeIdx={idx} />}
      />
    </PipelineSubSiteShell>
  );
}
