import { useState } from 'react';
import { filmAudio } from '../lib/filmAudio';
import { type SiteRoute } from '../components/ProposalHeader';
import {
  CinemaInteractivePipeline,
  CinemaSubSiteShell,
  type CinemaStep,
} from '../components/CinemaWorkflowShowcase';

interface ErpWrapperPageProps {
  showTechnical: boolean;
  onNavigate: (route: SiteRoute) => void;
}

type IndustryTrack = 'all' | 'real-estate' | 'manufacturing';

const PROPERTY_STEPS: CinemaStep[] = [
  {
    num: '01',
    label: 'Enquiry & Visit',
    source: 'Live ERP Free Flats',
    engine: 'Auto-Assign Broker',
    output: 'WhatsApp Visit Confirmed',
    accent: '#6EE7B7',
  },
  {
    num: '02',
    label: '48h Flat Lock',
    source: 'Booking Register',
    engine: 'Timed Hold Engine',
    output: 'Zero Double-Booking',
    accent: '#F59E0B',
  },
  {
    num: '03',
    label: 'Cost Sheet PDF',
    source: 'Rate + GST + Parking',
    engine: 'Auto PDF Generator',
    output: 'Allotment + KYC Sent',
    accent: '#6EE7B7',
  },
  {
    num: '04',
    label: 'Slab Demand',
    source: 'Slab + Receipt Ledger',
    engine: 'Due Rule Engine',
    output: 'Auto Demand + Alert',
    accent: '#F97316',
  },
  {
    num: '05',
    label: 'Agreement & NOC',
    source: 'KYC + Payment %',
    engine: 'RERA & Stamp Tracker',
    output: 'Bank NOC Ready',
    accent: '#FDE68A',
  },
  {
    num: '06',
    label: 'Keys Handover',
    source: '₹0 Final Balance',
    engine: 'No-Dues Verifier',
    output: 'Possession Letter ✓',
    accent: '#10B981',
  },
];

const MFG_STEPS: CinemaStep[] = [
  {
    num: '01',
    label: 'Sales Order',
    source: 'ERP SO #408',
    engine: 'Read-Only Pull',
    output: '180 pcs Scheduled',
    accent: '#6EE7B7',
  },
  {
    num: '02',
    label: 'Raw Stock',
    source: 'BOM & Store Bin',
    engine: 'Reorder Threshold',
    output: 'CRCA Low Alert (420 kg)',
    accent: '#F97316',
  },
  {
    num: '03',
    label: 'Production',
    source: 'Press #2 Log',
    engine: 'Batch Tracker',
    output: '180 pcs Running',
    accent: '#FDE68A',
  },
  {
    num: '04',
    label: 'Quality Check',
    source: 'QC Sheet Sync',
    engine: 'Pass/Reject Split',
    output: '96.6% Cleared',
    accent: '#6EE7B7',
  },
  {
    num: '05',
    label: 'Dispatch Bay',
    source: 'Packing List',
    engine: 'Vehicle & Bay Queue',
    output: 'MH-12-PQ Loaded',
    accent: '#F59E0B',
  },
  {
    num: '06',
    label: 'Challan Issued',
    source: 'ERP Invoice Link',
    engine: 'Auto Gate Pass',
    output: 'DC #194 Dispatched ✓',
    accent: '#10B981',
  },
];

const TOWER_UNITS = [
  { id: '401', x: 18, y: 50, base: '#25352D', ink: '#9DB3A7' },
  { id: '402', x: 76, y: 50, base: '#1B5E3C', ink: '#FFFFFF', focus: true },
  { id: '403', x: 134, y: 50, base: '#1B5E3C', ink: '#FFFFFF' },
  { id: '301', x: 18, y: 92, base: '#25352D', ink: '#9DB3A7' },
  { id: '302', x: 76, y: 92, base: '#D97706', ink: '#FFFFFF' },
  { id: '303', x: 134, y: 92, base: '#1B5E3C', ink: '#FFFFFF' },
  { id: '201', x: 18, y: 134, base: '#D97706', ink: '#FFFFFF' },
  { id: '202', x: 76, y: 134, base: '#25352D', ink: '#9DB3A7' },
  { id: '203', x: 134, y: 134, base: '#1B5E3C', ink: '#FFFFFF' },
  { id: '101', x: 18, y: 176, base: '#25352D', ink: '#9DB3A7' },
  { id: '102', x: 76, y: 176, base: '#25352D', ink: '#9DB3A7' },
  { id: '103', x: 134, y: 176, base: '#C25934', ink: '#FFFFFF' },
] as const;

export function ErpWrapperPage({ onNavigate }: ErpWrapperPageProps) {
  const [track, setTrack] = useState<IndustryTrack>('all');
  const [selectedPlot, setSelectedPlot] = useState('A-03');

  const showProperty = track === 'all' || track === 'real-estate';
  const showMfg = track === 'all' || track === 'manufacturing';

  const PLOTS = [
    { id: 'A-01', area: '1,800 sf', state: 'Registered', fill: '#2B3B33', ink: '#B5C7BD' },
    { id: 'A-02', area: '1,800 sf', state: 'Booked', fill: '#C25934', ink: '#FFFFFF' },
    { id: 'A-03', area: '1,850 sf', state: 'Available', fill: '#1B5E3C', ink: '#FFFFFF' },
    { id: 'A-04', area: '2,100 sf', state: '48h Hold', fill: '#D97706', ink: '#070C09' },
    { id: 'B-01', area: '1,650 sf', state: 'Available', fill: '#1B5E3C', ink: '#FFFFFF' },
    { id: 'B-02', area: '1,700 sf', state: 'Booked', fill: '#C25934', ink: '#FFFFFF' },
    { id: 'C-01', area: '1,600 sf', state: 'Registered', fill: '#2B3B33', ink: '#B5C7BD' },
    { id: 'C-04', area: '1,900 sf', state: 'Overdue ₹8.2L', fill: '#991B1B', ink: '#FFFFFF' },
  ];
  const activePlotObj = PLOTS.find((p) => p.id === selectedPlot) ?? PLOTS[2];

  return (
    <CinemaSubSiteShell
      indexCode="01 · ERP WRAPPER"
      title="Keep your ERP untouched."
      tagline="Read-only local office sync for Property Sellers & Manufacturing."
      defaultOffering={
        track === 'manufacturing'
          ? 'ERP Wrapper · Manufacturing'
          : 'ERP Wrapper · Real Estate'
      }
      onNavigate={onNavigate}
      topControls={
        <div
          role="tablist"
          aria-label="Filter ERP Wrapper workflow"
          className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] p-1"
        >
          {(
            [
              { id: 'all', label: 'All Tracks' },
              { id: 'real-estate', label: 'Property & Building' },
              { id: 'manufacturing', label: 'Manufacturing' },
            ] as const
          ).map((tab) => {
            const active = track === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  filmAudio.playClick();
                  setTrack(tab.id);
                }}
                className={`min-h-10 rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-white text-[#070C09]'
                    : 'text-[#B5C7BD] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      }
    >
      {/* TRACK A: PROPERTY & BUILDING SELLER 6-STAGE CINEMA FLOW */}
      {showProperty && (
        <>
          <CinemaInteractivePipeline
            sectionCode="01 · Property & Building Seller"
            headline="Enquiry to Keys Handover — on your existing ERP."
            steps={PROPERTY_STEPS}
            renderVisual={(idx, step) => {
              const focusStates = ['FREE', '48h HOLD', 'BOOKED', '₹8.2L DUE', 'RERA OK', 'KEYS ✓'];
              const focusFill =
                idx === 1
                  ? '#D97706'
                  : idx === 3
                    ? '#C25934'
                    : idx === 5
                      ? '#10B981'
                      : '#1B5E3C';
              return (
                <svg
                  viewBox="0 0 840 270"
                  fill="none"
                  role="img"
                  aria-label="Property and building seller ERP wrapper visual"
                  className="h-auto w-full"
                >
                  <path d="M0 68 H840 M0 135 H840 M0 202 H840" stroke="#18241E" strokeWidth="1" />
                  <line x1="210" y1="145" x2="325" y2="145" stroke="#6EE7B7" strokeWidth="2.8" strokeDasharray="6 6" />
                  <line x1="475" y1="145" x2="575" y2="145" stroke={step.accent} strokeWidth="2.8" strokeDasharray="6 6" />

                  {/* Left: Existing ERP Vault */}
                  <g transform="translate(26, 48)">
                    <rect width="184" height="192" rx="16" fill="#111C16" stroke="#365143" strokeWidth="1.8" />
                    <rect width="184" height="38" rx="16" fill="#182820" />
                    <text x="92" y="24" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                      LOCAL ERP · SAFE
                    </text>
                    <rect x="16" y="54" width="152" height="36" rx="8" fill="#0A120E" stroke="#284034" />
                    <text x="92" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
                      {step.source}
                    </text>
                    <rect x="16" y="102" width="152" height="32" rx="8" fill="#142C20" stroke="#6EE7B7" />
                    <text x="92" y="122" textAnchor="middle" fill="#6EE7B7" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                      READ-ONLY SYNC
                    </text>
                    <text x="92" y="164" textAnchor="middle" fill="#8CA698" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                      0% Code Changed
                    </text>
                  </g>

                  {/* Center: Nhurdel Wrapper Core */}
                  <g transform="translate(400, 145)">
                    <circle r="72" fill="#0E1B14" stroke={step.accent} strokeWidth="2.4" />
                    <circle r="54" stroke="#FDE68A" strokeOpacity="0.65" strokeWidth="2" strokeDasharray="10 7" />
                    <circle r="36" fill={focusFill} />
                    <text x="0" y="-4" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                      STEP {step.num}
                    </text>
                    <text x="0" y="13" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                      WRAPPER
                    </text>
                  </g>

                  {/* Right: Wing A Building Stack + Flat 402 Status */}
                  <g transform="translate(575, 22)">
                    <rect width="202" height="226" rx="16" fill="#111C16" stroke={step.accent} strokeWidth="1.8" />
                    <rect width="202" height="36" rx="16" fill="#1B5E3C" />
                    <text x="101" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                      WING A · FLAT 402: {focusStates[idx]}
                    </text>
                    {TOWER_UNITS.map((u) => {
                      const isFocus = 'focus' in u && u.focus;
                      return (
                        <g key={u.id}>
                          <rect
                            x={u.x}
                            y={u.y}
                            width="50"
                            height="32"
                            rx="7"
                            fill={isFocus ? focusFill : u.base}
                            stroke={isFocus ? '#FDE68A' : 'none'}
                            strokeWidth={isFocus ? '2.2' : '0'}
                          />
                          <text
                            x={u.x + 25}
                            y={u.y + 20}
                            textAnchor="middle"
                            fill={isFocus ? '#FFFFFF' : u.ink}
                            fontSize="11"
                            fontWeight="700"
                            fontFamily="IBM Plex Mono, monospace"
                          >
                            {u.id}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                </svg>
              );
            }}
          />

          {/* Compact Interactive Dark Plot Map */}
          <section className="border-b border-white/10 py-10 sm:py-14">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <span className="tabular-nums-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FDE68A]">
                    02 · Interactive Site Map
                  </span>
                  <h2 className="mt-1 font-display text-xl sm:text-3xl font-bold text-white">
                    Tap any plot for live ERP status.
                  </h2>
                </div>
                <span className="tabular-nums-mono text-xs text-[#6EE7B7]">
                  {activePlotObj.id} · {activePlotObj.area} · {activePlotObj.state}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {PLOTS.map((plot) => {
                  const active = plot.id === selectedPlot;
                  return (
                    <button
                      key={plot.id}
                      type="button"
                      onClick={() => {
                        filmAudio.playClick();
                        setSelectedPlot(plot.id);
                      }}
                      className={`flex min-h-24 flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                        active
                          ? 'scale-[1.02] border-white shadow-xl'
                          : 'border-white/10 opacity-90 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: plot.fill, color: plot.ink }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="tabular-nums-mono text-base font-bold">
                          {plot.id}
                        </span>
                        <span className="tabular-nums-mono text-[11px] opacity-85">
                          {plot.area}
                        </span>
                      </div>
                      <span className="text-xs font-bold">{plot.state}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </>
      )}

      {/* TRACK B: MANUFACTURING SO -> CHALLAN 6-STAGE CINEMA FLOW */}
      {showMfg && (
        <CinemaInteractivePipeline
          sectionCode="03 · Manufacturing ERP Wrapper"
          headline="Sales Order to Delivery Challan — live on the floor."
          steps={MFG_STEPS}
          renderVisual={(idx, step) => (
            <svg
              viewBox="0 0 840 230"
              fill="none"
              role="img"
              aria-label="Manufacturing sales order to delivery challan animated pipeline"
              className="h-auto w-full"
            >
              <path d="M0 115 H840" stroke="#18241E" strokeWidth="1" />
              <line x1="70" y1="86" x2="770" y2="86" stroke="#24382D" strokeWidth="5" strokeLinecap="round" />
              <line
                x1="70"
                y1="86"
                x2={70 + (idx / 5) * 700}
                y2="86"
                stroke={step.accent}
                strokeWidth="5"
                strokeLinecap="round"
              />
              {MFG_STEPS.map((st, sIdx) => {
                const cx = 70 + (sIdx / 5) * 700;
                const current = sIdx === idx;
                const done = sIdx <= idx;
                return (
                  <g key={st.num}>
                    <circle
                      cx={cx}
                      cy="86"
                      r={current ? 18 : 11}
                      fill={current ? st.accent : done ? '#1B5E3C' : '#111C16'}
                      stroke={current ? '#FFFFFF' : '#6EE7B7'}
                      strokeWidth="2.2"
                    />
                    <text
                      x={cx}
                      y="90"
                      textAnchor="middle"
                      fill={current ? '#070C09' : '#FFFFFF'}
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {st.num}
                    </text>
                    <text
                      x={cx}
                      y="134"
                      textAnchor="middle"
                      fill={current ? '#FFFFFF' : '#8CA698'}
                      fontSize="11.5"
                      fontWeight={current ? '700' : '500'}
                    >
                      {st.label}
                    </text>
                    {current && (
                      <text
                        x={cx}
                        y="162"
                        textAnchor="middle"
                        fill={st.accent}
                        fontSize="11"
                        fontWeight="700"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {st.output}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          )}
        />
      )}
    </CinemaSubSiteShell>
  );
}
