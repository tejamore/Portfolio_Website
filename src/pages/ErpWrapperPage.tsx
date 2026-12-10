import { useState } from 'react';
import {
  InteractiveStageRunner,
  PipelineSubSiteShell,
  type PipelineStep,
} from '../components/PipelineSubSiteShell';
import { type SiteRoute } from '../components/ProposalHeader';

interface ErpWrapperPageProps {
  showTechnical: boolean;
  onNavigate: (route: SiteRoute) => void;
}

type WrapperTrack = 'all' | 'property' | 'manufacturing';

const PROPERTY_STEPS: PipelineStep[] = [
  {
    num: '01',
    stageTag: 'Stage 1 → 2',
    label: 'Enquiry & Visit',
    source: 'Walk-in / Portal Lead',
    engine: 'Python Sync → Wing A Table',
    output: 'Live Free Flats Shown',
  },
  {
    num: '02',
    stageTag: 'Stage 2 → 3',
    label: '48h Flat Lock',
    source: 'Flat A-402 Token Hold',
    engine: 'PostgreSQL 48h Expiry Lock',
    output: 'Zero Double-Booking',
  },
  {
    num: '03',
    stageTag: 'Stage 3 → 4B',
    label: 'Cost Sheet PDF',
    source: 'ERP Rate Card + Floor Rise',
    engine: 'Auto Stamp Duty & GST Calc',
    output: 'Branded PDF on WhatsApp',
  },
  {
    num: '04',
    stageTag: 'Stage 3 → 4B',
    label: 'Slab Demand',
    source: '5th Slab Site Milestone',
    engine: 'Ageing & Payment Schedule',
    output: 'Auto Demand Letter Sent',
  },
  {
    num: '05',
    stageTag: 'Stage 3 → 4A',
    label: 'Agreement & NOC',
    source: 'Bank Loan & Reg. Docs',
    engine: 'Checklist State in Postgres',
    output: 'Metabase Closure Board',
  },
  {
    num: '06',
    stageTag: 'Stage 4A + 4B',
    label: 'Keys Handover',
    source: 'Zero Dues Verified',
    engine: 'Snag Sheet & Ledger Closed',
    output: 'Possession Letter Issued',
  },
];

const MANUFACTURING_STEPS: PipelineStep[] = [
  {
    num: '01',
    stageTag: 'Stage 1 → 2',
    label: 'Sales Order',
    source: 'ERP SO #408 · 240 Panels',
    engine: 'Python 5-Min Read Sync',
    output: 'Job Card Queued',
  },
  {
    num: '02',
    stageTag: 'Stage 2 → 3',
    label: 'Raw Material',
    source: 'CRCA 1.2mm Store Bins',
    engine: 'BOM Check in PostgreSQL',
    output: 'Low-Stock Reorder Alert',
  },
  {
    num: '03',
    stageTag: 'Stage 3 → 4A',
    label: 'Production',
    source: 'Press #2 Batch Counter',
    engine: 'Shift Output Aggregation',
    output: 'Live Shop-Floor BI',
  },
  {
    num: '04',
    stageTag: 'Stage 3 → 4A',
    label: 'QC Check',
    source: 'Batch Inspection Log',
    engine: '96.6% Pass / 3.4% Rework',
    output: 'Rejection Alert if > 4%',
  },
  {
    num: '05',
    stageTag: 'Stage 3 → 4B',
    label: 'Dispatch Bay',
    source: 'Bay 2 · MH-12-TR-4410',
    engine: 'Packing & Gate Match',
    output: 'Dispatch Ready Ping',
  },
  {
    num: '06',
    stageTag: 'Stage 4A + 4B',
    label: 'Delivery Challan',
    source: 'Signed DC #194 PDF',
    engine: 'Archived in PostgreSQL',
    output: 'WhatsApp & Email Sent',
  },
];

interface PlotUnit {
  code: string;
  size: string;
  facing: string;
  status: 'Available' | '48h Hold' | 'Booked' | 'Overdue' | 'Registered';
  buyer: string;
  nextAction: string;
}

const SITE_PLOTS: PlotUnit[] = [
  { code: 'A-01', size: '1,200 sq.ft', facing: 'East', status: 'Registered', buyer: 'R. Deshmukh', nextAction: 'Handover complete' },
  { code: 'A-02', size: '1,200 sq.ft', facing: 'East', status: 'Booked', buyer: 'S. Kulkarni', nextAction: '5th slab due in 6d' },
  { code: 'A-03', size: '1,500 sq.ft', facing: 'Corner', status: '48h Hold', buyer: 'M. Joshi', nextAction: 'Token lock: 31h left' },
  { code: 'A-04', size: '1,200 sq.ft', facing: 'North', status: 'Available', buyer: '—', nextAction: 'Ready for Cost Sheet PDF' },
  { code: 'B-01', size: '1,450 sq.ft', facing: 'East', status: 'Overdue', buyer: 'A. Patil', nextAction: 'Auto WhatsApp reminder sent' },
  { code: 'B-02', size: '1,450 sq.ft', facing: 'North', status: 'Booked', buyer: 'K. Nair', nextAction: 'Bank NOC uploaded' },
  { code: 'B-03', size: '1,450 sq.ft', facing: 'North', status: 'Available', buyer: '—', nextAction: 'Ready for site visit' },
  { code: 'B-04', size: '1,800 sq.ft', facing: 'Park', status: '48h Hold', buyer: 'P. Shah', nextAction: 'Token lock: 14h left' },
  { code: 'C-01', size: '1,600 sq.ft', facing: 'East', status: 'Registered', buyer: 'V. Menon', nextAction: 'Keys & docs delivered' },
  { code: 'C-02', size: '1,600 sq.ft', facing: 'West', status: 'Available', buyer: '—', nextAction: 'Instant quote enabled' },
  { code: 'C-03', size: '1,600 sq.ft', facing: 'West', status: 'Booked', buyer: 'D. Verma', nextAction: 'Agreement draft ready' },
  { code: 'C-04', size: '2,100 sq.ft', facing: 'Corner', status: 'Available', buyer: '—', nextAction: 'Premium corner unit' },
];

const STATUS_STYLE: Record<PlotUnit['status'], string> = {
  Available: 'border-emerald-300 bg-emerald-50 text-emerald-900',
  '48h Hold': 'border-amber-300 bg-amber-50 text-amber-900',
  Booked: 'border-blue-300 bg-blue-50 text-blue-900',
  Overdue: 'border-rose-300 bg-rose-50 text-rose-900',
  Registered: 'border-slate-300 bg-slate-100 text-slate-800',
};

const STATUS_DOT: Record<PlotUnit['status'], string> = {
  Available: 'bg-emerald-500',
  '48h Hold': 'bg-amber-500',
  Booked: 'bg-[#2563EB]',
  Overdue: 'bg-rose-500',
  Registered: 'bg-slate-600',
};

function PropertyStageVisual({ activeIdx }: { activeIdx: number }) {
  const flat402Color =
    activeIdx === 0
      ? '#10B981'
      : activeIdx === 1
      ? '#F59E0B'
      : activeIdx === 3
      ? '#EF4444'
      : '#2563EB';
  const flat402Tag =
    activeIdx === 0
      ? 'FREE'
      : activeIdx === 1
      ? '48H HOLD'
      : activeIdx === 2
      ? 'QUOTE PDF'
      : activeIdx === 3
      ? 'SLAB DUE'
      : activeIdx === 4
      ? 'NOC OK'
      : 'HANDOVER';

  return (
    <svg
      viewBox="0 0 880 260"
      fill="none"
      role="img"
      aria-label="Property ERP wrapper 4-stage pipeline diagram"
      className="h-auto w-full"
    >
      {/* Stage 1 Box */}
      <rect x="20" y="34" width="180" height="192" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
      <text x="110" y="60" textAnchor="middle" fill="#2563EB" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        STAGE 1 · ERP SERVER
      </text>
      <text x="110" y="78" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
        Unit &amp; Receipt DB
      </text>
      <rect x="42" y="96" width="136" height="32" rx="6" fill="#EFF6FF" stroke="#BFDBFE" />
      <text x="110" y="116" textAnchor="middle" fill="#1E3A5F" fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
        Wing A · 12 Flats
      </text>
      <rect x="42" y="138" width="136" height="32" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
      <text x="110" y="158" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
        Rate + Slab Ledger
      </text>
      <text x="110" y="204" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        Read-Only Connection
      </text>

      {/* Connector 1->2 */}
      <line x1="202" y1="130" x2="252" y2="130" stroke="#2563EB" strokeWidth="2.5" strokeDasharray="5 4" />
      <path d="M246 124 L254 130 L246 136" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Stage 2 & 3 Box */}
      <rect x="258" y="34" width="210" height="192" rx="14" fill="#0F172A" stroke="#2563EB" strokeWidth="2" />
      <text x="363" y="60" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        STAGE 2–3 · ETL + POSTGRES
      </text>
      <text x="363" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
        Property State Engine
      </text>
      <rect x="280" y="96" width="166" height="44" rx="8" fill="#1E293B" stroke="#334155" />
      <text x="363" y="114" textAnchor="middle" fill="#93C5FD" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        Active Unit: Flat A-402
      </text>
      <text x="363" y="131" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        STATUS: {flat402Tag}
      </text>
      <rect x="280" y="152" width="166" height="48" rx="8" fill="#172554" stroke="#2563EB" />
      <text x="363" y="172" textAnchor="middle" fill="#BFDBFE" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        Python Rules Engine
      </text>
      <text x="363" y="189" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
        Step 0{activeIdx + 1} / 06 Synced
      </text>

      {/* Connector 3->4 */}
      <line x1="470" y1="130" x2="520" y2="130" stroke="#2563EB" strokeWidth="2.5" strokeDasharray="5 4" />
      <path d="M514 124 L522 130 L514 136" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Stage 4A & 4B Visual: Live Wing A Stack + Output */}
      <rect x="526" y="20" width="334" height="220" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
      <text x="546" y="46" fill="#2563EB" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        STAGE 4A/4B · WING A LIVE STACK &amp; ALERTS
      </text>

      {/* 3x4 Flat Grid */}
      {[
        { id: '401', x: 546, y: 62, c: '#2563EB' },
        { id: '402', x: 622, y: 62, c: flat402Color, highlight: true },
        { id: '403', x: 698, y: 62, c: '#10B981' },
        { id: '301', x: 546, y: 102, c: '#2563EB' },
        { id: '302', x: 622, y: 102, c: '#64748B' },
        { id: '303', x: 698, y: 102, c: '#F59E0B' },
        { id: '201', x: 546, y: 142, c: '#64748B' },
        { id: '202', x: 622, y: 142, c: '#10B981' },
        { id: '203', x: 698, y: 142, c: '#2563EB' },
      ].map((f) => (
        <g key={f.id}>
          <rect
            x={f.x}
            y={f.y}
            width="66"
            height="32"
            rx="6"
            fill={f.highlight ? f.c : '#F8FAFC'}
            stroke={f.c}
            strokeWidth={f.highlight ? 2.4 : 1.5}
          />
          <text
            x={f.x + 33}
            y={f.y + 20}
            textAnchor="middle"
            fill={f.highlight ? '#FFFFFF' : '#0F172A'}
            fontSize="11"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
          >
            A-{f.id}
          </text>
        </g>
      ))}

      {/* Output Pill Column */}
      <rect x="778" y="62" width="66" height="112" rx="8" fill="#EFF6FF" stroke="#BFDBFE" />
      <text x="811" y="96" textAnchor="middle" fill="#1D4ED8" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        AUTO
      </text>
      <text x="811" y="114" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        PDF
      </text>
      <text x="811" y="132" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        + WA
      </text>
      <text x="811" y="150" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        + BI
      </text>

      {/* Bottom Legend */}
      <text x="546" y="218" fill="#64748B" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        Green: Free · Amber: 48h Hold · Blue: Booked · Red: Overdue
      </text>
    </svg>
  );
}

function ManufacturingStageVisual({ activeIdx }: { activeIdx: number }) {
  const nodes = [
    { label: 'SO #408', sub: '240 Units' },
    { label: 'CRCA Bin', sub: 'BOM Check' },
    { label: 'Press #2', sub: 'Live Shift' },
    { label: 'QC Pass', sub: '96.6%' },
    { label: 'Bay 2', sub: 'Packed' },
    { label: 'DC #194', sub: 'Sent PDF' },
  ];

  return (
    <svg
      viewBox="0 0 880 220"
      fill="none"
      role="img"
      aria-label="Manufacturing ERP wrapper 4-stage pipeline diagram"
      className="h-auto w-full"
    >
      <text x="24" y="34" fill="#2563EB" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        STAGE 1 ERP → STAGE 2 PYTHON ETL → STAGE 3 POSTGRESQL → STAGE 4A/4B BI &amp; ALERTS
      </text>

      {nodes.map((node, idx) => {
        const x = 24 + idx * 142;
        const isDone = idx < activeIdx;
        const isCurrent = idx === activeIdx;
        return (
          <g key={node.label}>
            {idx > 0 && (
              <line
                x1={x - 16}
                y1="118"
                x2={x}
                y2="118"
                stroke={idx <= activeIdx ? '#2563EB' : '#CBD5E1'}
                strokeWidth="2.8"
              />
            )}
            <rect
              x={x}
              y="62"
              width="126"
              height="112"
              rx="14"
              fill={isCurrent ? '#0F172A' : isDone ? '#EFF6FF' : '#FFFFFF'}
              stroke={isCurrent ? '#2563EB' : isDone ? '#3B82F6' : '#CBD5E1'}
              strokeWidth={isCurrent ? 2.4 : 1.6}
            />
            <text
              x={x + 63}
              y="92"
              textAnchor="middle"
              fill={isCurrent ? '#38BDF8' : '#2563EB'}
              fontSize="10"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
            >
              STEP 0{idx + 1}
            </text>
            <text
              x={x + 63}
              y="120"
              textAnchor="middle"
              fill={isCurrent ? '#FFFFFF' : '#0F172A'}
              fontSize="14"
              fontWeight="700"
              fontFamily="Space Grotesk, sans-serif"
            >
              {node.label}
            </text>
            <text
              x={x + 63}
              y="144"
              textAnchor="middle"
              fill={isCurrent ? '#CBD5E1' : '#64748B'}
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {node.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function ErpWrapperPage({ onNavigate }: ErpWrapperPageProps) {
  const [track, setTrack] = useState<WrapperTrack>('all');
  const [selectedPlot, setSelectedPlot] = useState<PlotUnit>(SITE_PLOTS[2]);

  return (
    <PipelineSubSiteShell
      stageBadge="Stage 1 → Stage 4A/4B · ERP Wrapper"
      title="ERP Wrapper · Property & Manufacturing"
      subtitle="Zero ERP code changes. Python ETL syncs your in-house database to PostgreSQL, live BI & instant alerts."
      defaultOffering="ERP Wrapper · Real Estate"
      onNavigate={onNavigate}
      topControls={
        <div
          role="tablist"
          aria-label="Filter ERP wrapper tracks"
          className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1"
        >
          {(
            [
              { id: 'all', label: 'All Tracks' },
              { id: 'property', label: 'Property & Building' },
              { id: 'manufacturing', label: 'Manufacturing' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={track === item.id}
              onClick={() => setTrack(item.id)}
              className={`min-h-9 rounded-lg px-3 text-xs font-semibold transition-colors ${
                track === item.id
                  ? 'bg-[#0F172A] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      }
    >
      {(track === 'all' || track === 'property') && (
        <>
          <InteractiveStageRunner
            kicker="Track 01 · Property & Building Seller"
            heading="Enquiry → 48h Flat Lock → Cost Sheet → Handover"
            steps={PROPERTY_STEPS}
            renderVisual={(idx) => <PropertyStageVisual activeIdx={idx} />}
          />

          {/* Interactive Bright Site Plot Map (Stage 4A Live View) */}
          <section
            aria-label="Interactive site plot availability map"
            className="border-b border-slate-200 bg-white py-8 sm:py-12"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="tabular-nums-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                    Stage 4A · Live Plot &amp; Inventory Board
                  </p>
                  <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
                    Tap any plot to inspect PostgreSQL status.
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                  {(['Available', '48h Hold', 'Booked', 'Overdue', 'Registered'] as const).map(
                    (st) => (
                      <span key={st} className="inline-flex items-center gap-1.5">
                        <span className={`h-2.5 w-2.5 rounded-full ${STATUS_DOT[st]}`} />
                        {st}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:col-span-8">
                  {SITE_PLOTS.map((plot) => {
                    const active = plot.code === selectedPlot.code;
                    return (
                      <button
                        key={plot.code}
                        type="button"
                        onClick={() => setSelectedPlot(plot)}
                        className={`flex min-h-20 flex-col justify-between rounded-xl border p-3 text-left transition-all ${
                          STATUS_STYLE[plot.status]
                        } ${active ? 'ring-2 ring-[#2563EB] shadow-sm' : 'hover:opacity-90'}`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display text-sm font-bold">{plot.code}</span>
                          <span className={`h-2.5 w-2.5 rounded-full ${STATUS_DOT[plot.status]}`} />
                        </div>
                        <span className="tabular-nums-mono text-[11px] font-semibold">
                          {plot.status}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Plot Live Inspector */}
                <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 lg:col-span-4">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="tabular-nums-mono text-xs font-bold uppercase text-[#2563EB]">
                        PostgreSQL Unit Record
                      </span>
                      <span className="tabular-nums-mono text-xs font-semibold text-slate-500">
                        {selectedPlot.facing}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[#0F172A]">
                      Plot {selectedPlot.code}
                    </h3>

                    <dl className="mt-4 space-y-2.5 text-sm">
                      <div className="flex justify-between border-b border-slate-200 pb-2">
                        <dt className="text-slate-500">Area</dt>
                        <dd className="font-semibold text-[#0F172A]">{selectedPlot.size}</dd>
                      </div>
                      <div className="flex justify-between border-b border-slate-200 pb-2">
                        <dt className="text-slate-500">Status</dt>
                        <dd className="font-semibold text-[#0F172A]">{selectedPlot.status}</dd>
                      </div>
                      <div className="flex justify-between border-b border-slate-200 pb-2">
                        <dt className="text-slate-500">Buyer</dt>
                        <dd className="font-semibold text-[#0F172A]">{selectedPlot.buyer}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-4 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-3">
                    <span className="tabular-nums-mono block text-[10px] font-bold uppercase text-[#1D4ED8]">
                      Stage 4B Automated Trigger
                    </span>
                    <span className="mt-0.5 block text-xs font-semibold text-[#0F172A]">
                      {selectedPlot.nextAction}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {(track === 'all' || track === 'manufacturing') && (
        <InteractiveStageRunner
          kicker="Track 02 · Manufacturing Operations"
          heading="Sales Order #408 → Shop Floor → Delivery Challan #194"
          steps={MANUFACTURING_STEPS}
          renderVisual={(idx) => <ManufacturingStageVisual activeIdx={idx} />}
        />
      )}
    </PipelineSubSiteShell>
  );
}
