import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { PROPERTY_SELLER_SCENE } from '../data/proposalScenes';
import { SceneFrame } from '../components/SceneFrame';

interface SceneProps {
  showTechnical: boolean;
  presentationMode: boolean;
  isActive?: boolean;
}

interface SellerStage {
  num: string;
  shortTitle: string;
  erpReads: string;
  wrapperAction: string;
  autoOutput: string;
  unitTag: string;
  accent: string;
  softBg: string;
}

const SELLER_STAGES: SellerStage[] = [
  {
    num: '01',
    shortTitle: 'Enquiry & Visit',
    erpReads: 'Live Free Flats',
    wrapperAction: 'Auto-Assigns Broker',
    autoOutput: 'WhatsApp Visit Slot',
    unitTag: 'WING A · 14 FREE',
    accent: '#1B5E3C',
    softBg: '#E8F1EC',
  },
  {
    num: '02',
    shortTitle: 'Flat Lock & Token',
    erpReads: 'Booking Ledger',
    wrapperAction: '48h Hold Lock',
    autoOutput: 'Zero Double-Book',
    unitTag: 'FLAT A-402 · HOLD',
    accent: '#D97706',
    softBg: '#FEF3C7',
  },
  {
    num: '03',
    shortTitle: 'Cost Sheet & KYC',
    erpReads: 'Rate + GST + Parking',
    wrapperAction: 'Builds Branded PDF',
    autoOutput: 'Allotment + KYC Sent',
    unitTag: '₹1.18 Cr · PDF ✓',
    accent: '#1B5E3C',
    softBg: '#E8F1EC',
  },
  {
    num: '04',
    shortTitle: 'Slab Demand',
    erpReads: 'Slab + Receipt Ledger',
    wrapperAction: 'Triggers Due Rules',
    autoOutput: 'Auto Demand + Alert',
    unitTag: '5TH SLAB · ₹8.2 L',
    accent: '#C25934',
    softBg: '#F9ECE6',
  },
  {
    num: '05',
    shortTitle: 'Agreement & NOC',
    erpReads: 'KYC + Payment %',
    wrapperAction: 'Tracks Stamp & RERA',
    autoOutput: 'Bank NOC Ready',
    unitTag: 'REG + NOC · OK',
    accent: '#D97706',
    softBg: '#FEF3C7',
  },
  {
    num: '06',
    shortTitle: 'Key Handover',
    erpReads: '₹0 Final Balance',
    wrapperAction: 'Verifies No-Dues',
    autoOutput: 'Possession Letter ✓',
    unitTag: 'FLAT A-402 · KEYS',
    accent: '#14492E',
    softBg: '#E8F1EC',
  },
];

const TOWER_FLATS = [
  { id: '401', x: 16, y: 42, status: 'sold' },
  { id: '402', x: 64, y: 42, status: 'focus' },
  { id: '403', x: 112, y: 42, status: 'free' },
  { id: '301', x: 16, y: 78, status: 'sold' },
  { id: '302', x: 64, y: 78, status: 'booked' },
  { id: '303', x: 112, y: 78, status: 'free' },
  { id: '201', x: 16, y: 114, status: 'booked' },
  { id: '202', x: 64, y: 114, status: 'sold' },
  { id: '203', x: 112, y: 114, status: 'free' },
  { id: '101', x: 16, y: 150, status: 'sold' },
  { id: '102', x: 64, y: 150, status: 'sold' },
  { id: '103', x: 112, y: 150, status: 'booked' },
] as const;

export function ScenePropertySellerFlow({
  showTechnical,
  presentationMode,
  isActive = true,
}: SceneProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);

  const stage = SELLER_STAGES[activeStep];

  // Calm automatic walkthrough across all 6 Property & Building Seller stages
  useEffect(() => {
    if (!autoPlay || !isActive || prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % SELLER_STAGES.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [autoPlay, isActive]);

  // Continuous live packet animation inside the ERP Wrapper SVG
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const syncDot = svg.querySelector('[data-prop="sync-dot"]');
      const outDot = svg.querySelector('[data-prop="out-dot"]');
      const hubSpin = svg.querySelector('[data-prop="hub-spin"]');
      const focusFlat = svg.querySelector('[data-prop="focus-flat"]');
      const outputCard = svg.querySelector('[data-prop="output-card"]');

      gsap.fromTo(
        syncDot,
        { x: 0, opacity: 0.2 },
        {
          x: 110,
          opacity: 1,
          duration: 1.4,
          repeat: -1,
          repeatDelay: 0.35,
          ease: 'power1.inOut',
        }
      );

      gsap.fromTo(
        outDot,
        { x: 0, opacity: 0.2 },
        {
          x: 110,
          opacity: 1,
          duration: 1.4,
          delay: 0.55,
          repeat: -1,
          repeatDelay: 0.35,
          ease: 'power1.inOut',
        }
      );

      gsap.to(hubSpin, {
        rotation: 360,
        duration: 7,
        repeat: -1,
        ease: 'none',
        transformOrigin: 'center center',
      });

      gsap.fromTo(
        focusFlat,
        { scale: 0.9, transformOrigin: 'center center' },
        { scale: 1.06, duration: 0.45, ease: 'back.out(1.7)' }
      );

      gsap.fromTo(
        outputCard,
        { y: 8, opacity: 0.4 },
        { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' }
      );
    }, svgRef);

    return () => ctx.revert();
  }, [activeStep]);

  // Dynamic color for Flat A-402 as it moves from Enquiry -> Hold -> Booked -> Slab -> Reg -> Handed Over
  const focusFill =
    activeStep === 0
      ? '#1B5E3C'
      : activeStep === 1
        ? '#D97706'
        : activeStep === 3
          ? '#C25934'
          : '#14492E';

  const focusLabel =
    activeStep === 0
      ? 'FREE'
      : activeStep === 1
        ? 'HOLD'
        : activeStep === 2
          ? 'BOOKED'
          : activeStep === 3
            ? 'DUE'
            : activeStep === 4
              ? 'REG'
              : 'KEYS ✓';

  return (
    <SceneFrame
      scene={PROPERTY_SELLER_SCENE}
      headline="Property & building seller workflow."
      sampleNote="ERP Wrapper · Live flow"
      showTechnical={showTechnical}
      presentationMode={presentationMode}
    >
      <div className="rounded-2xl border border-[#DFD7C8] bg-white p-3 sm:p-5">
        {/* Top bar: Stage indicator + Play/Pause */}
        <div className="mb-3 flex items-center justify-between gap-2 px-0.5">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="tabular-nums-mono inline-flex items-center justify-center rounded-md px-2 py-0.5 text-[11px] font-bold text-white shrink-0"
              style={{ backgroundColor: stage.accent }}
            >
              {stage.num}/06
            </span>
            <span className="font-display text-sm sm:text-base font-bold text-[#141D18] truncate">
              {stage.shortTitle}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setAutoPlay((prev) => !prev)}
            aria-label={autoPlay ? 'Pause workflow walkthrough' : 'Play workflow walkthrough'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DFD7C8] bg-[#FAF8F3] text-[#141D18] hover:border-[#1B5E3C]"
          >
            {autoPlay ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Dominant Animated ERP Wrapper Architecture + Live Tower Stack SVG */}
        <svg
          ref={svgRef}
          viewBox="0 0 840 280"
          fill="none"
          role="img"
          aria-label="Animated Property and Building Seller ERP Wrapper workflow connecting Local ERP through Nhurdel Wrapper to live Tower Flat Status and Automated Output"
          className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
        >
          {/* Subtle architectural blueprint grid */}
          <path d="M0 70 H840 M0 140 H840 M0 210 H840" stroke="#EFEAE0" strokeWidth="1" />
          <path d="M210 0 V280 M420 0 V280 M630 0 V280" stroke="#EFEAE0" strokeWidth="1" />

          {/* Top 6-Stage Mini Progress Rail inside SVG */}
          <line x1="70" y1="26" x2="770" y2="26" stroke="#DFD7C8" strokeWidth="3" strokeLinecap="round" />
          <line
            x1="70"
            y1="26"
            x2={70 + (activeStep / (SELLER_STAGES.length - 1)) * 700}
            y2="26"
            stroke={stage.accent}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {SELLER_STAGES.map((s, idx) => {
            const cx = 70 + (idx / (SELLER_STAGES.length - 1)) * 700;
            const reached = idx <= activeStep;
            const current = idx === activeStep;
            return (
              <g
                key={s.num}
                onClick={() => {
                  setAutoPlay(false);
                  setActiveStep(idx);
                }}
                className="cursor-pointer"
              >
                <circle
                  cx={cx}
                  cy="26"
                  r={current ? 11 : 7}
                  fill={current ? s.accent : reached ? '#1B5E3C' : '#FFFFFF'}
                  stroke={current ? '#141D18' : '#1B5E3C'}
                  strokeWidth="2"
                />
                <text
                  x={cx}
                  y="30"
                  textAnchor="middle"
                  fill={reached ? '#FFFFFF' : '#141D18'}
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {s.num}
                </text>
              </g>
            );
          })}

          {/* Conduits: Local ERP -> Wrapper Hub -> Building & Auto Output */}
          <line x1="196" y1="158" x2="306" y2="158" stroke="#1B5E3C" strokeWidth="2.8" strokeDasharray="6 5" />
          <line x1="454" y1="158" x2="564" y2="158" stroke={stage.accent} strokeWidth="2.8" strokeDasharray="6 5" />

          {/* Animated Data Packets */}
          <g data-prop="sync-dot" className="packet-glow">
            <circle cx="196" cy="158" r="10" fill="#1B5E3C" fillOpacity="0.25" />
            <circle cx="196" cy="158" r="4.8" fill="#1B5E3C" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>
          <g data-prop="out-dot" className="packet-glow">
            <circle cx="454" cy="158" r="10" fill={stage.accent} fillOpacity="0.28" />
            <circle cx="454" cy="158" r="4.8" fill={stage.accent} stroke="#FFFFFF" strokeWidth="1.5" />
          </g>

          {/* BLOCK 1 (Left): EXISTING LOCAL ERP (UNTOUCHED) */}
          <g transform="translate(26, 62)">
            <rect width="170" height="192" rx="14" fill="#FFFFFF" stroke="#141D18" strokeWidth="1.8" />
            <rect width="170" height="36" rx="14" fill="#141D18" />
            <text x="85" y="23" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              1 · YOUR ERP
            </text>

            <rect x="14" y="50" width="142" height="34" rx="8" fill="#FAF8F3" stroke="#DFD7C8" />
            <text x="85" y="71" textAnchor="middle" fill="#141D18" fontSize="11" fontWeight="700">
              {stage.erpReads}
            </text>

            <rect x="14" y="96" width="142" height="30" rx="8" fill="#E8F1EC" stroke="#1B5E3C" />
            <text x="85" y="115" textAnchor="middle" fill="#14492E" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              READ-ONLY SYNC
            </text>

            <rect x="14" y="138" width="142" height="38" rx="8" fill="#FAF8F3" stroke="#EFEAE0" />
            <text x="85" y="155" textAnchor="middle" fill="#526058" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              Tally / Legacy ERP
            </text>
            <text x="85" y="170" textAnchor="middle" fill="#1B5E3C" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              0% Code Change
            </text>
          </g>

          {/* BLOCK 2 (Center): NHURDEL ERP WRAPPER ENGINE */}
          <g transform="translate(380, 158)">
            <circle r="72" fill="#141D18" stroke={stage.accent} strokeWidth="2.5" />
            <g data-prop="hub-spin">
              <circle r="56" stroke="#6EE7B7" strokeWidth="2.4" strokeDasharray="11 7" />
            </g>
            <circle r="38" fill={stage.accent} />
            <text x="0" y="-10" textAnchor="middle" fill="#FDE68A" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              WRAPPER
            </text>
            <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
              {stage.num} · AUTO
            </text>
            <text x="0" y="21" textAnchor="middle" fill="#E8F1EC" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
              RULE ENGINE
            </text>

            {/* Compact active rule pill below hub */}
            <rect x="-78" y="80" width="156" height="24" rx="8" fill="#141D18" />
            <text x="0" y="96" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              {stage.wrapperAction}
            </text>
          </g>

          {/* BLOCK 3 (Right): LIVE BUILDING TOWER STACK + INSTANT SELLER OUTPUT */}
          <g transform="translate(564, 58)" data-prop="output-card">
            {/* Live 4-Floor Building Stack (Wing A) */}
            <rect width="166" height="198" rx="14" fill="#FFFFFF" stroke="#1B5E3C" strokeWidth="1.8" />
            <rect width="166" height="32" rx="14" fill="#1B5E3C" />
            <text x="83" y="20" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              WING A · LIVE FLATS
            </text>

            {TOWER_FLATS.map((flat) => {
              const isFocus = flat.status === 'focus';
              const fill = isFocus
                ? focusFill
                : flat.status === 'free'
                  ? '#1B5E3C'
                  : flat.status === 'booked'
                    ? '#D97706'
                    : '#CBD5CE';
              const ink = flat.status === 'sold' ? '#141D18' : '#FFFFFF';
              return (
                <g key={flat.id} data-prop={isFocus ? 'focus-flat' : undefined}>
                  <rect
                    x={flat.x}
                    y={flat.y}
                    width="38"
                    height="28"
                    rx="6"
                    fill={fill}
                    stroke={isFocus ? '#141D18' : 'none'}
                    strokeWidth={isFocus ? '2' : '0'}
                  />
                  <text
                    x={flat.x + 19}
                    y={flat.y + 17}
                    textAnchor="middle"
                    fill={ink}
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {flat.id}
                  </text>
                </g>
              );
            })}

            {/* Right-edge Auto Action Output Badge */}
            <g transform="translate(174, 24)">
              <rect width="84" height="150" rx="12" fill="#141D18" stroke={stage.accent} strokeWidth="1.8" />
              <text x="42" y="24" textAnchor="middle" fill="#FDE68A" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                FLAT 402
              </text>
              <rect x="10" y="34" width="64" height="26" rx="6" fill={focusFill} />
              <text x="42" y="51" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                {focusLabel}
              </text>

              <line x1="12" y1="74" x2="72" y2="74" stroke="#2D3E35" strokeWidth="1" />

              <circle cx="42" cy="96" r="14" fill="#1B5E3C" />
              <path d="M36 96 L40 100 L48 92" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

              <text x="42" y="128" textAnchor="middle" fill="#6EE7B7" fontSize="8.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                AUTO SENT
              </text>
              <text x="42" y="141" textAnchor="middle" fill="#D8CEBC" fontSize="8">
                WA · Mail
              </text>
            </g>
          </g>
        </svg>

        {/* Compact 3-Step Visual Chain for Active Stage (Mobile-Friendly, Minimal Words) */}
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div className="flex items-center justify-between rounded-xl border border-[#EFEAE0] bg-[#FAF8F3] px-3 py-2.5">
            <div>
              <span className="tabular-nums-mono block text-[10px] font-bold uppercase text-[#526058]">
                ERP Reads
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#141D18]">
                {stage.erpReads}
              </span>
            </div>
            <ArrowRight className="h-4 w-4 text-[#1B5E3C] shrink-0 hidden sm:block" aria-hidden="true" />
          </div>

          <div className="flex items-center justify-between rounded-xl border border-[#EFEAE0] bg-[#FAF8F3] px-3 py-2.5">
            <div>
              <span className="tabular-nums-mono block text-[10px] font-bold uppercase text-[#526058]">
                Wrapper Does
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#141D18]">
                {stage.wrapperAction}
              </span>
            </div>
            <ArrowRight className="h-4 w-4 text-[#C25934] shrink-0 hidden sm:block" aria-hidden="true" />
          </div>

          <div
            className="flex items-center justify-between rounded-xl border px-3 py-2.5"
            style={{ backgroundColor: stage.softBg, borderColor: stage.accent }}
          >
            <div>
              <span className="tabular-nums-mono block text-[10px] font-bold uppercase" style={{ color: stage.accent }}>
                Auto Output
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#141D18]">
                {stage.autoOutput}
              </span>
            </div>
            <span
              className="tabular-nums-mono text-[10px] font-bold shrink-0"
              style={{ color: stage.accent }}
            >
              {stage.unitTag}
            </span>
          </div>
        </div>

        {/* 6 Thumb-Friendly Interactive Step Tabs */}
        <div
          role="tablist"
          aria-label="Property and building seller stages"
          className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
        >
          {SELLER_STAGES.map((item, idx) => {
            const active = idx === activeStep;
            return (
              <button
                key={item.num}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setAutoPlay(false);
                  setActiveStep(idx);
                }}
                className={`flex min-h-12 flex-col justify-center rounded-xl border px-3 py-2 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#1B5E3C] ${
                  active
                    ? 'border-[#141D18] bg-[#141D18] text-white shadow-sm'
                    : 'border-[#DFD7C8] bg-[#FAF8F3] text-[#141D18] hover:border-[#1B5E3C] hover:bg-white'
                }`}
              >
                <span
                  className={`tabular-nums-mono text-[10px] font-bold ${
                    active ? 'text-[#FDE68A]' : 'text-[#C25934]'
                  }`}
                >
                  {item.num}
                </span>
                <span className="mt-0.5 text-xs font-bold leading-tight truncate">
                  {item.shortTitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </SceneFrame>
  );
}
