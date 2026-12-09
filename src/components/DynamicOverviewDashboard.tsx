import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { type SiteRoute } from './ProposalHeader';

interface DynamicOverviewDashboardProps {
  onNavigate: (route: SiteRoute) => void;
}

interface VisualLens {
  id: Exclude<SiteRoute, 'home'>;
  key: 'mfg' | 're' | 'excel' | 'cloud' | 'custom';
  tab: string;
  title: string;
  stats: Array<{ value: number; suffix?: string; label: string; color: string; tick?: boolean }>;
  feed: Array<{ ref: string; action: string; metric: string; tone: 'green' | 'amber' | 'terracotta' }>;
}

const CYCLE_MS = 6000;

const LENSES: VisualLens[] = [
  {
    id: 'erp-wrapper',
    key: 'mfg',
    tab: 'Manufacturing',
    title: 'SO → Delivery Challan',
    stats: [
      { value: 18, label: 'Orders', color: '#14492E', tick: true },
      { value: 12, label: 'Challans', color: '#B45309', tick: true },
      { value: 2, label: 'Alerts', color: '#C25934' },
    ],
    feed: [
      { ref: 'SO #408', action: 'QC → Dispatch', metric: '420 pcs', tone: 'green' },
      { ref: 'BIN B-04', action: 'Low Stock Alert', metric: '12 kg', tone: 'terracotta' },
      { ref: 'DC #194', action: 'Challan Ready', metric: 'Shipped', tone: 'amber' },
      { ref: 'SO #411', action: 'Store Allocated', metric: '180 pcs', tone: 'green' },
    ],
  },
  {
    id: 'erp-wrapper',
    key: 're',
    tab: 'Property Seller',
    title: 'Flat Lock → Keys Handover',
    stats: [
      { value: 14, label: 'Free Flats', color: '#14492E' },
      { value: 29, label: 'Demand PDFs', color: '#B45309', tick: true },
      { value: 6, label: 'Overdue', color: '#C25934' },
    ],
    feed: [
      { ref: 'FLAT A-402', action: '48h Hold Locked', metric: '0 Conflict', tone: 'green' },
      { ref: '5TH SLAB', action: 'Demand PDF Sent', metric: '₹8.2 L', tone: 'terracotta' },
      { ref: 'WING A', action: 'Cost Sheet + KYC', metric: 'Auto PDF', tone: 'amber' },
      { ref: 'FLAT B-204', action: 'No-Dues → Keys', metric: 'Handover ✓', tone: 'green' },
    ],
  },
  {
    id: 'excel-automation',
    key: 'excel',
    tab: 'Excel Mail',
    title: '08:30 AM Auto Mail',
    stats: [
      { value: 6, label: 'Sheets', color: '#14492E' },
      { value: 14, label: 'Auto Mails', color: '#B45309', tick: true },
      { value: 100, suffix: '%', label: 'Delivered', color: '#1B5E3C' },
    ],
    feed: [
      { ref: '08:29 AM', action: '6 Sheets Merged', metric: '0 Errors', tone: 'green' },
      { ref: '08:30 AM', action: 'Director PDF', metric: 'Sent', tone: 'green' },
      { ref: '08:30 AM', action: 'Dispatch Brief', metric: '5 Orders', tone: 'amber' },
      { ref: '08:31 AM', action: 'Client Reminders', metric: '6 Mails', tone: 'terracotta' },
    ],
  },
  {
    id: 'web-cloud',
    key: 'cloud',
    tab: 'Bot & Cloud',
    title: 'WhatsApp Bot & Cloud',
    stats: [
      { value: 38, label: 'Bot Replies', color: '#14492E', tick: true },
      { value: 99, suffix: '%', label: 'Uptime', color: '#B45309' },
      { value: 12, label: 'Web Leads', color: '#C25934', tick: true },
    ],
    feed: [
      { ref: 'WA BOT', action: 'SO #408 Status', metric: '1.2s', tone: 'green' },
      { ref: 'WEB LEAD', action: 'Enquiry Synced', metric: 'Live', tone: 'amber' },
      { ref: 'WA BOT', action: 'Free Plots Query', metric: '14 Free', tone: 'green' },
      { ref: 'CLOUD', action: 'Auto-SSL Check', metric: '99.9%', tone: 'green' },
    ],
  },
  {
    id: 'custom-automation',
    key: 'custom',
    tab: 'Custom Flow',
    title: 'Your Custom Workflow',
    stats: [
      { value: 14, label: 'Custom Rules', color: '#14492E', tick: true },
      { value: 32, label: 'Auto PDFs', color: '#B45309', tick: true },
      { value: 4, suffix: ' Wk', label: 'Go-Live', color: '#C25934' },
    ],
    feed: [
      { ref: 'RULE #04', action: 'Quote PDF Mailed', metric: 'Auto', tone: 'green' },
      { ref: 'APPROVAL', action: 'WhatsApp Signed', metric: 'Synced', tone: 'amber' },
      { ref: 'LEDGER', action: 'Daily Match', metric: '0 Diff', tone: 'green' },
      { ref: 'HANDOFF', action: 'Teams Notified', metric: '2 Teams', tone: 'terracotta' },
    ],
  },
];

function AnimatedHeroStageSvg({ lensKey }: { lensKey: VisualLens['key'] }) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const flowDots = svg.querySelectorAll('[data-stage-dot]');
      flowDots.forEach((dot, i) => {
        gsap.fromTo(
          dot,
          { x: 0, opacity: 0 },
          {
            x: 170,
            opacity: 1,
            duration: 1.7,
            delay: i * 0.45,
            repeat: -1,
            repeatDelay: 0.3,
            ease: 'power1.inOut',
          }
        );
      });

      const bars = svg.querySelectorAll('[data-stage-bar]');
      if (bars.length) {
        gsap.fromTo(
          bars,
          { scaleY: 0.2, transformOrigin: 'bottom center' },
          {
            scaleY: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            repeat: -1,
            repeatDelay: 2.2,
            yoyo: true,
          }
        );
      }

      const tiles = svg.querySelectorAll('[data-stage-tile]');
      if (tiles.length) {
        gsap.fromTo(
          tiles,
          { scale: 0.88, opacity: 0.55, transformOrigin: 'center center' },
          {
            scale: 1,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: 'back.out(1.6)',
          }
        );
      }

      const spin = svg.querySelectorAll('[data-stage-spin]');
      if (spin.length) {
        gsap.to(spin, {
          rotation: 360,
          duration: 6,
          repeat: -1,
          ease: 'none',
          transformOrigin: 'center center',
        });
      }

      const pops = svg.querySelectorAll('[data-stage-pop]');
      if (pops.length) {
        gsap.fromTo(
          pops,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.25,
            ease: 'back.out(1.5)',
          }
        );
      }
    }, svgRef);

    return () => ctx.revert();
  }, [lensKey]);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 760 280"
      fill="none"
      role="img"
      aria-label="Live animated automation diagram"
      className="h-full w-full max-h-[340px]"
    >
      {/* Clean Subtle Drafting Grid */}
      <path d="M0 70 H760 M0 140 H760 M0 210 H760" stroke="#EFEAE0" strokeWidth="1" />
      <path d="M190 0 V280 M380 0 V280 M570 0 V280" stroke="#EFEAE0" strokeWidth="1" />

      {/* Horizontal Animated Connectors */}
      <line x1="215" y1="140" x2="310" y2="140" stroke="#1B5E3C" strokeWidth="3" strokeDasharray="7 6" />
      <line x1="450" y1="140" x2="545" y2="140" stroke="#C25934" strokeWidth="3" strokeDasharray="7 6" />

      {/* Traveling Glowing Data Dots */}
      <g data-stage-dot className="packet-glow">
        <circle cx="215" cy="140" r="10" fill="#1B5E3C" fillOpacity="0.25" />
        <circle cx="215" cy="140" r="5" fill="#1B5E3C" stroke="#FFFFFF" strokeWidth="1.6" />
      </g>
      <g data-stage-dot className="packet-glow">
        <circle cx="380" cy="140" r="10" fill="#C25934" fillOpacity="0.28" />
        <circle cx="380" cy="140" r="5" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.6" />
      </g>

      {lensKey === 'mfg' && (
        <>
          {/* Left Node: Local ERP */}
          <g transform="translate(30, 52)">
            <rect width="185" height="176" rx="18" fill="#FFFFFF" stroke="#141D18" strokeWidth="2" />
            <rect width="185" height="42" rx="18" fill="#141D18" />
            <text x="92" y="26" textAnchor="middle" fill="#FDE68A" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              LOCAL ERP
            </text>
            <rect x="20" y="60" width="145" height="26" rx="7" fill="#FAF8F3" stroke="#DFD7C8" />
            <text x="92" y="78" textAnchor="middle" fill="#141D18" fontSize="12" fontWeight="600">
              Sales Order #408
            </text>
            <rect x="20" y="96" width="145" height="26" rx="7" fill="#FAF8F3" stroke="#DFD7C8" />
            <text x="92" y="114" textAnchor="middle" fill="#141D18" fontSize="12" fontWeight="600">
              BOM &amp; Store
            </text>
            <rect x="20" y="132" width="145" height="26" rx="7" fill="#E8F1EC" stroke="#1B5E3C" />
            <text x="92" y="150" textAnchor="middle" fill="#14492E" fontSize="11.5" fontWeight="700">
              Read-Only Sync
            </text>
          </g>

          {/* Center Engine: Spinning Auto-Sync Hub */}
          <g transform="translate(380, 140)">
            <circle r="68" fill="#141D18" stroke="#1B5E3C" strokeWidth="2.5" />
            <g data-stage-spin>
              <circle r="52" stroke="#6EE7B7" strokeWidth="2.5" strokeDasharray="12 8" />
            </g>
            <circle r="30" fill="#1B5E3C" />
            <text x="0" y="-3" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              AUTO
            </text>
            <text x="0" y="14" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              SYNC
            </text>
          </g>

          {/* Right Output: Live Challan + Animated Bars */}
          <g transform="translate(545, 52)">
            <rect width="185" height="176" rx="18" fill="#FFFFFF" stroke="#1B5E3C" strokeWidth="2" />
            <rect width="185" height="42" rx="18" fill="#1B5E3C" />
            <text x="92" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              DC #194 LIVE
            </text>
            <g transform="translate(26, 62)">
              <rect data-stage-bar x="0" y="42" width="24" height="54" rx="5" fill="#1B5E3C" />
              <rect data-stage-bar x="36" y="22" width="24" height="74" rx="5" fill="#2F7A53" />
              <rect data-stage-bar x="72" y="8" width="24" height="88" rx="5" fill="#D97706" />
              <rect data-stage-bar x="108" y="30" width="24" height="66" rx="5" fill="#C25934" />
            </g>
          </g>
        </>
      )}

      {lensKey === 're' && (
        <>
          <g transform="translate(30, 52)">
            <rect width="185" height="176" rx="18" fill="#FFFFFF" stroke="#141D18" strokeWidth="2" />
            <rect width="185" height="42" rx="18" fill="#141D18" />
            <text x="92" y="26" textAnchor="middle" fill="#FDE68A" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              ERP + WING A
            </text>
            <rect x="20" y="58" width="145" height="28" rx="7" fill="#FEF3C7" stroke="#D97706" />
            <text x="92" y="77" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="700">
              Flat A-402 · Lock
            </text>
            <rect x="20" y="94" width="145" height="28" rx="7" fill="#F9ECE6" stroke="#C25934" />
            <text x="92" y="113" textAnchor="middle" fill="#A54725" fontSize="11.5" fontWeight="700">
              5th Slab · Demand
            </text>
            <rect x="20" y="130" width="145" height="28" rx="7" fill="#E8F1EC" stroke="#1B5E3C" />
            <text x="92" y="149" textAnchor="middle" fill="#14492E" fontSize="11.5" fontWeight="700">
              No-Dues → Keys ✓
            </text>
          </g>

          <g transform="translate(380, 140)">
            <circle r="68" fill="#141D18" stroke="#D97706" strokeWidth="2.5" />
            <g data-stage-spin>
              <circle r="52" stroke="#FDE68A" strokeWidth="2.5" strokeDasharray="10 8" />
            </g>
            <circle r="30" fill="#B45309" />
            <text x="0" y="-3" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              SELLER
            </text>
            <text x="0" y="14" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              FLOW
            </text>
          </g>

          {/* Animated Building Tower Floor Stack */}
          <g transform="translate(545, 52)">
            <rect width="185" height="176" rx="18" fill="#FFFFFF" stroke="#1B5E3C" strokeWidth="2" />
            <rect width="185" height="42" rx="18" fill="#1B5E3C" />
            <text x="92" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              TOWER STACK
            </text>
            <g transform="translate(22, 56)">
              {[
                { x: 0, y: 0, fill: '#CBD5CE', txt: '401', ink: '#141D18' },
                { x: 49, y: 0, fill: '#D97706', txt: '402', ink: '#FFFFFF' },
                { x: 98, y: 0, fill: '#1B5E3C', txt: '403', ink: '#FFFFFF' },
                { x: 0, y: 36, fill: '#CBD5CE', txt: '301', ink: '#141D18' },
                { x: 49, y: 36, fill: '#C25934', txt: '302', ink: '#FFFFFF' },
                { x: 98, y: 36, fill: '#1B5E3C', txt: '303', ink: '#FFFFFF' },
                { x: 0, y: 72, fill: '#141D18', txt: '201', ink: '#FDE68A' },
                { x: 49, y: 72, fill: '#1B5E3C', txt: '202', ink: '#FFFFFF' },
                { x: 98, y: 72, fill: '#CBD5CE', txt: '203', ink: '#141D18' },
              ].map((t) => (
                <g key={t.txt} data-stage-tile>
                  <rect x={t.x} y={t.y} width="42" height="30" rx="6" fill={t.fill} />
                  <text x={t.x + 21} y={t.y + 19} textAnchor="middle" fill={t.ink} fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    {t.txt}
                  </text>
                </g>
              ))}
            </g>
          </g>
        </>
      )}

      {lensKey === 'excel' && (
        <>
          <g transform="translate(30, 52)">
            <rect width="185" height="176" rx="18" fill="#FFFFFF" stroke="#1B5E3C" strokeWidth="2" />
            <rect width="185" height="42" rx="18" fill="#1B5E3C" />
            <text x="92" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              EXCEL / SHEETS
            </text>
            <g transform="translate(22, 58)">
              {[0, 32, 64].map((y) => (
                <g key={y}>
                  <rect x="0" y={y} width="42" height="24" rx="5" fill="#E8F1EC" />
                  <rect x="48" y={y} width="44" height="24" rx="5" fill="#FAF8F3" stroke="#DFD7C8" />
                  <rect x="98" y={y} width="42" height="24" rx="5" fill="#FEF3C7" />
                </g>
              ))}
            </g>
          </g>

          <g transform="translate(380, 140)">
            <circle r="68" fill="#141D18" stroke="#D97706" strokeWidth="2.5" />
            <g data-stage-spin>
              <circle r="52" stroke="#FDE68A" strokeWidth="2.5" strokeDasharray="8 8" />
            </g>
            <circle r="32" fill="#D97706" />
            <text x="0" y="-2" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              08:30
            </text>
            <text x="0" y="15" textAnchor="middle" fill="#141D18" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              AM
            </text>
          </g>

          <g transform="translate(545, 52)" data-stage-pop>
            <rect width="185" height="176" rx="18" fill="#FFFFFF" stroke="#C25934" strokeWidth="2" />
            <rect width="185" height="42" rx="18" fill="#C25934" />
            <text x="92" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              AUTO MAIL
            </text>
            <rect x="28" y="64" width="129" height="84" rx="12" fill="#FAF8F3" stroke="#C25934" strokeWidth="2" />
            <path d="M32 68 L92 112 L152 68" stroke="#C25934" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="148" cy="64" r="14" fill="#1B5E3C" />
            <path d="M142 64 L146 68 L154 60" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </>
      )}

      {lensKey === 'cloud' && (
        <>
          <g transform="translate(30, 52)" data-stage-pop>
            <rect width="185" height="176" rx="18" fill="#141D18" stroke="#25D366" strokeWidth="2" />
            <rect width="185" height="42" rx="18" fill="#1B5E3C" />
            <text x="92" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              WHATSAPP
            </text>
            <rect x="18" y="60" width="124" height="36" rx="12" fill="#23332B" />
            <text x="80" y="83" textAnchor="middle" fill="#FDE68A" fontSize="12.5" fontWeight="700">
              “SO #408?”
            </text>
            <rect x="42" y="110" width="126" height="42" rx="12" fill="#25D366" />
            <text x="105" y="136" textAnchor="middle" fill="#141D18" fontSize="12.5" fontWeight="700">
              Shipped · 1.2s ✓
            </text>
          </g>

          <g transform="translate(380, 140)">
            <circle r="68" fill="#141D18" stroke="#6EE7B7" strokeWidth="2.5" />
            <g data-stage-spin>
              <circle r="52" stroke="#6EE7B7" strokeWidth="2.5" strokeDasharray="10 6" />
            </g>
            <circle r="30" fill="#1B5E3C" />
            <text x="0" y="-2" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              CLOUD
            </text>
            <text x="0" y="14" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              99.9%
            </text>
          </g>

          <g transform="translate(545, 52)">
            <rect width="185" height="176" rx="18" fill="#FFFFFF" stroke="#141D18" strokeWidth="2" />
            <rect width="185" height="42" rx="18" fill="#141D18" />
            <circle cx="24" cy="21" r="4.5" fill="#C25934" />
            <circle cx="38" cy="21" r="4.5" fill="#D97706" />
            <circle cx="52" cy="21" r="4.5" fill="#6EE7B7" />
            <text x="122" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              HTTPS LIVE
            </text>
            <rect x="20" y="60" width="145" height="44" rx="10" fill="#E8F1EC" />
            <text x="92" y="87" textAnchor="middle" fill="#14492E" fontSize="13" fontWeight="700">
              Fast Web App
            </text>
            <rect x="20" y="116" width="68" height="40" rx="8" fill="#FAF8F3" stroke="#DFD7C8" />
            <rect x="97" y="116" width="68" height="40" rx="8" fill="#FEF3C7" stroke="#D97706" />
          </g>
        </>
      )}

      {lensKey === 'custom' && (
        <>
          <g transform="translate(30, 52)">
            <rect width="185" height="176" rx="18" fill="#FFFFFF" stroke="#141D18" strokeWidth="2" />
            <rect width="185" height="42" rx="18" fill="#141D18" />
            <text x="92" y="26" textAnchor="middle" fill="#FDE68A" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              YOUR OPS
            </text>
            <rect x="20" y="60" width="145" height="28" rx="8" fill="#E8F1EC" />
            <text x="92" y="79" textAnchor="middle" fill="#14492E" fontSize="12" fontWeight="700">
              ERP + Excel
            </text>
            <rect x="20" y="96" width="145" height="28" rx="8" fill="#FEF3C7" />
            <text x="92" y="115" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="700">
              Approvals
            </text>
            <rect x="20" y="132" width="145" height="28" rx="8" fill="#F9ECE6" />
            <text x="92" y="151" textAnchor="middle" fill="#A54725" fontSize="12" fontWeight="700">
              Your Rules
            </text>
          </g>

          <g transform="translate(380, 140)">
            <circle r="68" fill="#141D18" stroke="#C25934" strokeWidth="2.5" />
            <g data-stage-spin>
              <circle r="52" stroke="#FDE68A" strokeWidth="2.5" strokeDasharray="11 7" />
            </g>
            <circle r="30" fill="#C25934" />
            <text x="0" y="-2" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              CUSTOM
            </text>
            <text x="0" y="14" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              ENGINE
            </text>
          </g>

          <g transform="translate(545, 52)" data-stage-pop>
            <rect width="185" height="176" rx="18" fill="#1B5E3C" stroke="#14492E" strokeWidth="2" />
            <text x="92" y="42" textAnchor="middle" fill="#FDE68A" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              LIVE IN 4 WKS
            </text>
            <rect x="22" y="62" width="141" height="30" rx="8" fill="#FFFFFF" />
            <text x="92" y="82" textAnchor="middle" fill="#141D18" fontSize="12" fontWeight="700">
              Auto PDFs ✓
            </text>
            <rect x="22" y="100" width="141" height="30" rx="8" fill="#FFFFFF" />
            <text x="92" y="120" textAnchor="middle" fill="#141D18" fontSize="12" fontWeight="700">
              WhatsApp Alerts ✓
            </text>
            <rect x="22" y="138" width="141" height="24" rx="8" fill="#141D18" />
            <text x="92" y="154" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              100% TAILORED
            </text>
          </g>
        </>
      )}
    </svg>
  );
}

export function DynamicOverviewDashboard({ onNavigate }: DynamicOverviewDashboardProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const txRowRef = useRef<HTMLDivElement>(null);

  const lens = LENSES[activeIdx];
  const isCycleRunning = autoPlay && !hoverPaused;

  useEffect(() => {
    if (!isCycleRunning || prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % LENSES.length);
      setTick(0);
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isCycleRunning]);

  useEffect(() => {
    if (!autoPlay || prefersReducedMotion()) return;
    const txTimer = window.setInterval(() => {
      setTick((prev) => prev + 1);
    }, 2000);
    return () => window.clearInterval(txTimer);
  }, [autoPlay, activeIdx]);

  useEffect(() => {
    const el = txRowRef.current;
    if (!el || prefersReducedMotion()) return;
    gsap.fromTo(el, { y: -8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.32, ease: 'power2.out' });
  }, [tick, activeIdx]);

  const activeTx = lens.feed[tick % lens.feed.length];
  const nextTx = lens.feed[(tick + 1) % lens.feed.length];

  return (
    <section
      id="main-dashboard-preview"
      aria-label="Live visual animation showcase"
      className="flex min-h-[calc(100dvh-4.2rem)] xl:h-[calc(100dvh-4.2rem)] w-full flex-col border-b border-[#D8CEBC] px-2.5 pt-2 pb-3 sm:px-4 lg:px-5"
    >
      <div
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
        className="blueprint-stage flex flex-1 min-h-0 w-full flex-col justify-between gap-3 rounded-2xl border-2 border-[#141D18]/15 bg-white p-3 sm:p-5 shadow-[0_22px_50px_-28px_rgba(20,29,24,0.22)]"
      >
        {/* TOP ROW: Compact Visual Mode Switcher */}
        <div className="flex flex-col gap-2.5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center justify-between gap-2">
            <h1 className="font-display text-lg sm:text-xl lg:text-2xl font-bold tracking-tight text-[#141D18]">
              {lens.title}
            </h1>
            <button
              type="button"
              onClick={() => onNavigate(lens.id)}
              className="btn-creative inline-flex xl:hidden min-h-9 shrink-0 items-center gap-1 rounded-xl bg-[#1B5E3C] px-3 text-xs font-semibold text-white whitespace-nowrap"
            >
              <span>Open</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-1.5 min-w-0">
            <div
              role="tablist"
              aria-label="Switch live animation"
              className="no-scrollbar flex flex-1 items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0 xl:flex-none"
            >
              {LENSES.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveIdx(idx);
                      setTick(0);
                    }}
                    className={`relative shrink-0 overflow-hidden min-h-10 rounded-xl border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#1B5E3C] ${
                      active
                        ? 'border-[#141D18] bg-[#141D18] text-white'
                        : 'border-[#D8CEBC] bg-[#FAF8F3] text-[#435149] hover:border-[#1B5E3C]'
                    }`}
                  >
                    {item.tab}
                    {active && isCycleRunning && (
                      <span
                        key={`${activeIdx}-bar`}
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2.5px] origin-left bg-[#6EE7B7]"
                        style={{ animation: `dash-tab-progress ${CYCLE_MS}ms linear forwards` }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              aria-label={autoPlay ? 'Pause animations' : 'Play animations'}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D8CEBC] bg-[#FAF8F3] text-[#141D18] hover:border-[#1B5E3C]"
            >
              {autoPlay ? (
                <Pause className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onNavigate(lens.id)}
              className="btn-creative hidden xl:inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-[#1B5E3C] px-4 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#14492E]"
            >
              <span>Explore</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* CENTERPIECE: Large Pure Visual Animation Canvas */}
        <div className="flex flex-1 min-h-[210px] items-center justify-center rounded-2xl border border-[#EFEAE0] bg-[#FAF8F3] p-2 sm:p-4 overflow-hidden">
          <AnimatedHeroStageSvg key={lens.key} lensKey={lens.key} />
        </div>

        {/* BOTTOM ROW: Minimal 3 Big Numbers + Live Animated Transaction Pulse */}
        <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-12 items-stretch">
          <div className="grid grid-cols-3 gap-2 lg:col-span-5">
            {lens.stats.map((st) => {
              const liveVal = st.tick ? st.value + (tick % 4) : st.value;
              const display =
                liveVal < 10 && !st.suffix ? `0${liveVal}` : `${liveVal}${st.suffix ?? ''}`;
              return (
                <div
                  key={st.label}
                  className="flex flex-col items-center justify-center rounded-xl border border-[#EFEAE0] bg-[#FAF8F3] px-2 py-2.5 text-center"
                >
                  <span
                    className="tabular-nums-mono text-xl sm:text-2xl font-bold leading-none"
                    style={{ color: st.color }}
                  >
                    {display}
                  </span>
                  <span className="mt-1 text-[11px] font-medium text-[#526058] truncate max-w-full">
                    {st.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col justify-center gap-1.5 rounded-xl bg-[#141D18] px-3.5 py-2.5 text-white lg:col-span-7">
            <div ref={txRowRef} className="flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <span className="tabular-nums-mono font-bold text-[#FDE68A] shrink-0">
                  {activeTx.ref}
                </span>
                <span className="truncate text-[#E8F1EC]">{activeTx.action}</span>
              </div>
              <span
                className={`tabular-nums-mono font-bold shrink-0 ${
                  activeTx.tone === 'terracotta'
                    ? 'text-[#FCA5A5]'
                    : activeTx.tone === 'amber'
                      ? 'text-[#FDE68A]'
                      : 'text-[#6EE7B7]'
                }`}
              >
                {activeTx.metric}
              </span>
            </div>

            <div className="hidden sm:flex items-center justify-between gap-2 border-t border-white/10 pt-1.5 text-[11px] opacity-75">
              <div className="flex items-center gap-2 min-w-0">
                <span className="tabular-nums-mono font-semibold text-[#B8D4C5] shrink-0">
                  {nextTx.ref}
                </span>
                <span className="truncate text-[#D8CEBC]">{nextTx.action}</span>
              </div>
              <span className="tabular-nums-mono text-white shrink-0">
                {nextTx.metric} · Sample data
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
