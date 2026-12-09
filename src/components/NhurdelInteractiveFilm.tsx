import {
  type MouseEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { filmAudio } from '../lib/filmAudio';
import { useDiscoveryChat } from '../lib/discoveryChatContext';
import { type SiteRoute } from './ProposalHeader';

interface NhurdelInteractiveFilmProps {
  onNavigate: (route: SiteRoute) => void;
}

interface FilmAct {
  id: 'click' | 'erp' | 'property' | 'mfg' | 'excel' | 'bot' | 'launch';
  number: string;
  label: string;
  caption: string;
  durationSec: number;
  accent: string;
  targetRoute?: Exclude<SiteRoute, 'home'>;
  offeringName?: string;
}

const FILM_ACTS: FilmAct[] = [
  {
    id: 'click',
    number: '01',
    label: 'The Click',
    caption: 'One click turns manual chaos into live flow.',
    durationSec: 10,
    accent: '#FDE68A',
  },
  {
    id: 'erp',
    number: '02',
    label: 'ERP Wrapper',
    caption: 'Keep your existing ERP untouched. Sync everything read-only.',
    durationSec: 11,
    accent: '#6EE7B7',
    targetRoute: 'erp-wrapper',
    offeringName: 'ERP Wrapper · Manufacturing',
  },
  {
    id: 'property',
    number: '03',
    label: 'Property Seller',
    caption: 'Enquiry → 48h Flat Lock → Slab Demand → Keys Handover.',
    durationSec: 13,
    accent: '#F59E0B',
    targetRoute: 'erp-wrapper',
    offeringName: 'ERP Wrapper · Real Estate',
  },
  {
    id: 'mfg',
    number: '04',
    label: 'Factory Flow',
    caption: 'Sales Order → Raw Stock → QC → Delivery Challan.',
    durationSec: 11,
    accent: '#6EE7B7',
    targetRoute: 'erp-wrapper',
    offeringName: 'ERP Wrapper · Manufacturing',
  },
  {
    id: 'excel',
    number: '05',
    label: '08:30 AM Mail',
    caption: 'Daily sheets auto-merge into director PDFs every morning.',
    durationSec: 10,
    accent: '#FDE68A',
    targetRoute: 'excel-automation',
    offeringName: 'Excel & Apps Script Mail',
  },
  {
    id: 'bot',
    number: '06',
    label: 'Bot & Cloud',
    caption: 'Ask WhatsApp. Verified answers from live ERP in 1.2s.',
    durationSec: 10,
    accent: '#34D399',
    targetRoute: 'chatbot',
    offeringName: 'Operations Chatbot',
  },
  {
    id: 'launch',
    number: '07',
    label: '4-Week Go-Live',
    caption: 'Live inside your business in 4 weeks.',
    durationSec: 12,
    accent: '#F97316',
    targetRoute: 'custom-automation',
    offeringName: 'Custom Automation',
  },
];

const TOTAL_SECONDS = FILM_ACTS.reduce((sum, a) => sum + a.durationSec, 0);

function formatTimecode(sec: number): string {
  const clamped = Math.max(0, Math.floor(sec));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

interface RippleItem {
  id: number;
  x: number;
  y: number;
}

function CinemaSceneCanvas({
  actId,
  snapped,
  beatIndex,
}: {
  actId: FilmAct['id'];
  snapped: boolean;
  beatIndex: number;
}) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Traveling data pulses
      const pulses = svg.querySelectorAll('[data-film="pulse"]');
      pulses.forEach((p, idx) => {
        const dist = Number(p.getAttribute('data-dist') || 220);
        gsap.fromTo(
          p,
          { x: 0, opacity: 0 },
          {
            x: dist,
            opacity: 1,
            duration: 1.65,
            delay: idx * 0.45,
            repeat: -1,
            repeatDelay: 0.25,
            ease: 'power1.inOut',
          }
        );
      });

      // Rotating rings / gears
      const spins = svg.querySelectorAll('[data-film="spin"]');
      if (spins.length) {
        gsap.to(spins, {
          rotation: 360,
          duration: 8,
          repeat: -1,
          ease: 'none',
          transformOrigin: 'center center',
        });
      }

      // Vertical laser scan beam
      const scan = svg.querySelector('[data-film="scan"]');
      if (scan) {
        gsap.fromTo(
          scan,
          { y: 0, opacity: 0.85 },
          {
            y: 132,
            duration: 1.4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );
      }

      // Entrance reveal for blocks
      const pops = svg.querySelectorAll('[data-film="pop"]');
      if (pops.length) {
        gsap.fromTo(
          pops,
          { y: 16, opacity: 0, scale: 0.94, transformOrigin: 'center center' },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.55,
            stagger: 0.09,
            ease: 'back.out(1.5)',
          }
        );
      }

      // Bar animations
      const bars = svg.querySelectorAll('[data-film="bar"]');
      if (bars.length) {
        gsap.fromTo(
          bars,
          { scaleY: 0.15, transformOrigin: 'bottom center' },
          {
            scaleY: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
          }
        );
      }

      // Act 01: Chaos -> Click Snap Alignment
      const chaosCards = svg.querySelectorAll('[data-film="chaos"]');
      if (chaosCards.length) {
        chaosCards.forEach((card, i) => {
          const targetX = Number(card.getAttribute('data-grid-x') || 0);
          const targetY = Number(card.getAttribute('data-grid-y') || 0);
          const randX = Number(card.getAttribute('data-chaos-x') || 0);
          const randY = Number(card.getAttribute('data-chaos-y') || 0);
          const randR = Number(card.getAttribute('data-chaos-r') || 0);

          if (snapped) {
            gsap.to(card, {
              x: targetX,
              y: targetY,
              rotation: 0,
              duration: 0.65,
              delay: i * 0.05,
              ease: 'back.out(1.6)',
              transformOrigin: 'center center',
            });
          } else {
            gsap.set(card, {
              x: randX,
              y: randY,
              rotation: randR,
              transformOrigin: 'center center',
            });
            gsap.to(card, {
              y: randY + (i % 2 === 0 ? -9 : 9),
              rotation: randR + (i % 2 === 0 ? 4 : -4),
              duration: 1.8 + i * 0.2,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            });
          }
        });
      }
    }, svgRef);

    return () => ctx.revert();
  }, [actId, snapped]);

  // Property Seller dynamic stage inside Act 03 (cycles through the 6 seller steps automatically)
  const propStep = beatIndex % 6;
  const propSteps = [
    { label: '01 · VISIT', flat402: '#1B5E3C', badge: 'FREE', out: 'Visit Booked' },
    { label: '02 · LOCK', flat402: '#D97706', badge: '48h HOLD', out: '0 Double-Book' },
    { label: '03 · COST PDF', flat402: '#1B5E3C', badge: 'ALLOTTED', out: 'PDF + KYC ✓' },
    { label: '04 · SLAB DUE', flat402: '#C25934', badge: '₹8.2L DUE', out: 'WA Demand Sent' },
    { label: '05 · REG & NOC', flat402: '#D97706', badge: 'RERA OK', out: 'Bank NOC Ready' },
    { label: '06 · KEYS ✓', flat402: '#10B981', badge: 'HANDOVER', out: 'No-Dues → Keys' },
  ];
  const curProp = propSteps[propStep];

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 900 400"
      fill="none"
      role="img"
      aria-label="Live browser-rendered interactive film animation"
      className="h-full w-full max-h-[52vh] sm:max-h-[58vh]"
    >
      {/* Subtle architectural dark-cinema reticle lines */}
      <path d="M0 100 H900 M0 200 H900 M0 300 H900" stroke="#1E2D25" strokeWidth="1" />
      <path d="M180 0 V400 M360 0 V400 M540 0 V400 M720 0 V400" stroke="#1E2D25" strokeWidth="1" />

      {/* ACT 01: THE CLICK (Chaos snaps into clean orchestrated system) */}
      {actId === 'click' && (
        <>
          {/* Center glowing click reticle */}
          <g transform="translate(450, 200)">
            <circle
              r={snapped ? 132 : 92}
              stroke={snapped ? '#6EE7B7' : '#FDE68A'}
              strokeOpacity={snapped ? 0.35 : 0.25}
              strokeWidth="1.5"
              strokeDasharray="8 8"
              data-film="spin"
            />
            {snapped && (
              <circle r="165" stroke="#1B5E3C" strokeOpacity="0.25" strokeWidth="1" />
            )}
          </g>

          {/* 4 Scattered Manual Files -> Snap cleanly into 4 aligned automation nodes */}
          {[
            {
              title: 'LOCAL ERP',
              sub: snapped ? 'Synced ✓' : 'Stuck Data',
              color: '#6EE7B7',
              cx: 135,
              cy: 90,
              cr: -14,
              gx: 140,
              gy: 135,
            },
            {
              title: 'EXCEL SHEETS',
              sub: snapped ? '08:30 Mail ✓' : 'Manual Merge',
              color: '#FDE68A',
              cx: 605,
              cy: 75,
              cr: 12,
              gx: 330,
              gy: 135,
            },
            {
              title: 'FLATS & PLOTS',
              sub: snapped ? 'Live Stack ✓' : 'Double Hold?',
              color: '#F59E0B',
              cx: 155,
              cy: 255,
              cr: 11,
              gx: 520,
              gy: 135,
            },
            {
              title: 'WHATSAPP',
              sub: snapped ? '1.2s Bot ✓' : 'Endless Calls',
              color: '#34D399',
              cx: 615,
              cy: 250,
              cr: -12,
              gx: 710,
              gy: 135,
            },
          ].map((item) => (
            <g
              key={item.title}
              data-film="chaos"
              data-chaos-x={item.cx}
              data-chaos-y={item.cy}
              data-chaos-r={item.cr}
              data-grid-x={item.gx}
              data-grid-y={item.gy}
            >
              <rect
                x="-78"
                y="-48"
                width="156"
                height="96"
                rx="16"
                fill={snapped ? '#13241B' : '#1A1E1C'}
                stroke={snapped ? item.color : '#394740'}
                strokeWidth={snapped ? '2' : '1.4'}
              />
              <text
                x="0"
                y="-8"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="13"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {item.title}
              </text>
              <text
                x="0"
                y="18"
                textAnchor="middle"
                fill={snapped ? item.color : '#9CA8A1'}
                fontSize="12"
                fontWeight="600"
              >
                {item.sub}
              </text>
            </g>
          ))}

          {/* Interactive Click Callout Badge at Bottom Center */}
          <g transform="translate(450, 315)" data-film="pop">
            <rect
              x="-118"
              y="-26"
              width="236"
              height="52"
              rx="26"
              fill={snapped ? '#1B5E3C' : '#C25934'}
              stroke={snapped ? '#6EE7B7' : '#FDE68A'}
              strokeWidth="1.8"
            />
            <text
              x="0"
              y="5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="13.5"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
            >
              {snapped ? 'FLOW ALIGNED ✓' : 'TAP ANYWHERE TO CLICK'}
            </text>
          </g>
        </>
      )}

      {/* ACT 02: ERP WRAPPER (Vaulted ERP -> Laser Scan -> Clean Sync Hub -> Live Outputs) */}
      {actId === 'erp' && (
        <>
          <line x1="255" y1="200" x2="365" y2="200" stroke="#6EE7B7" strokeWidth="3" strokeDasharray="7 6" />
          <line x1="535" y1="200" x2="645" y2="200" stroke="#FDE68A" strokeWidth="3" strokeDasharray="7 6" />

          <g data-film="pulse" data-dist="110" className="packet-glow">
            <circle cx="255" cy="200" r="10" fill="#6EE7B7" fillOpacity="0.28" />
            <circle cx="255" cy="200" r="5" fill="#6EE7B7" stroke="#0A0F0C" strokeWidth="1.5" />
          </g>
          <g data-film="pulse" data-dist="110" className="packet-glow">
            <circle cx="535" cy="200" r="10" fill="#FDE68A" fillOpacity="0.3" />
            <circle cx="535" cy="200" r="5" fill="#FDE68A" stroke="#0A0F0C" strokeWidth="1.5" />
          </g>

          {/* Left: Protected Existing ERP */}
          <g transform="translate(55, 92)" data-film="pop">
            <rect width="200" height="216" rx="20" fill="#131D17" stroke="#3E5A4C" strokeWidth="2" />
            <rect width="200" height="44" rx="20" fill="#1C2C23" />
            <text x="100" y="27" textAnchor="middle" fill="#FDE68A" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              YOUR ERP · SAFE
            </text>
            <rect x="20" y="64" width="160" height="28" rx="7" fill="#0D1410" stroke="#293E33" />
            <text x="100" y="83" textAnchor="middle" fill="#D5E3DB" fontSize="11.5" fontFamily="IBM Plex Mono, monospace">
              Tally / Legacy DB
            </text>
            <rect x="20" y="104" width="160" height="28" rx="7" fill="#0D1410" stroke="#293E33" />
            <text x="100" y="123" textAnchor="middle" fill="#D5E3DB" fontSize="11.5" fontFamily="IBM Plex Mono, monospace">
              Vouchers &amp; Units
            </text>
            <rect x="20" y="144" width="160" height="28" rx="7" fill="#0D1410" stroke="#293E33" />
            <text x="100" y="163" textAnchor="middle" fill="#6EE7B7" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              0% Code Changed
            </text>

            {/* Laser read-only scan beam */}
            <g transform="translate(18, 56)" data-film="scan">
              <rect width="164" height="8" rx="4" fill="#C25934" fillOpacity="0.38" />
              <line x1="0" y1="4" x2="164" y2="4" stroke="#F97316" strokeWidth="2.2" />
            </g>
          </g>

          {/* Center: Spinning Nhurdel Wrapper Core */}
          <g transform="translate(450, 200)" data-film="pop">
            <circle r="86" fill="#0E1B14" stroke="#6EE7B7" strokeWidth="2.5" />
            <g data-film="spin">
              <circle r="68" stroke="#FDE68A" strokeWidth="2.5" strokeDasharray="14 9" />
            </g>
            <circle r="44" fill="#1B5E3C" />
            <text x="0" y="-4" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              WRAPPER
            </text>
            <text x="0" y="16" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              READ-ONLY
            </text>
          </g>

          {/* Right: Clean Reporting Outputs */}
          <g transform="translate(645, 92)" data-film="pop">
            <rect width="200" height="216" rx="20" fill="#13241B" stroke="#6EE7B7" strokeWidth="2" />
            <rect width="200" height="44" rx="20" fill="#1B5E3C" />
            <text x="100" y="27" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              LIVE OFFICE APP
            </text>
            <rect x="20" y="64" width="160" height="36" rx="10" fill="#0C1711" stroke="#2F7A53" />
            <text x="100" y="87" textAnchor="middle" fill="#6EE7B7" fontSize="12.5" fontWeight="700">
              Live Dashboards ✓
            </text>
            <rect x="20" y="112" width="160" height="36" rx="10" fill="#0C1711" stroke="#D97706" />
            <text x="100" y="135" textAnchor="middle" fill="#FDE68A" fontSize="12.5" fontWeight="700">
              Auto PDFs &amp; Mail ✓
            </text>
            <rect x="20" y="160" width="160" height="36" rx="10" fill="#0C1711" stroke="#C25934" />
            <text x="100" y="183" textAnchor="middle" fill="#FCA5A5" fontSize="12.5" fontWeight="700">
              WhatsApp Alerts ✓
            </text>
          </g>
        </>
      )}

      {/* ACT 03: PROPERTY & BUILDING SELLER (Animated 4-Floor Tower + 6-Stage Seller Pipeline) */}
      {actId === 'property' && (
        <>
          {/* Top 6-Step Progress Rail */}
          <line x1="120" y1="48" x2="780" y2="48" stroke="#23332B" strokeWidth="4" strokeLinecap="round" />
          <line
            x1="120"
            y1="48"
            x2={120 + (propStep / 5) * 660}
            y2="48"
            stroke="#F59E0B"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {propSteps.map((st, idx) => {
            const x = 120 + (idx / 5) * 660;
            const active = idx === propStep;
            const done = idx <= propStep;
            return (
              <g key={st.label}>
                <circle
                  cx={x}
                  cy="48"
                  r={active ? 14 : 9}
                  fill={active ? '#F59E0B' : done ? '#1B5E3C' : '#141D18'}
                  stroke={active ? '#FFFFFF' : '#6EE7B7'}
                  strokeWidth="2"
                />
                <text
                  x={x}
                  y="78"
                  textAnchor="middle"
                  fill={active ? '#FDE68A' : '#8CA698'}
                  fontSize="10.5"
                  fontWeight={active ? '700' : '500'}
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {st.label}
                </text>
              </g>
            );
          })}

          {/* Left: Live Building Wing A Floor Stack */}
          <g transform="translate(80, 110)" data-film="pop">
            <rect width="236" height="248" rx="20" fill="#131F19" stroke="#6EE7B7" strokeWidth="2" />
            <rect width="236" height="42" rx="20" fill="#1B5E3C" />
            <text x="118" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              WING A · TOWER STACK
            </text>
            {[
              { id: '401', x: 20, y: 58, fill: '#2B3B33', ink: '#9DB3A7' },
              { id: '402', x: 88, y: 58, fill: curProp.flat402, ink: '#FFFFFF', focus: true },
              { id: '403', x: 156, y: 58, fill: '#1B5E3C', ink: '#FFFFFF' },
              { id: '301', x: 20, y: 104, fill: '#2B3B33', ink: '#9DB3A7' },
              { id: '302', x: 88, y: 104, fill: '#D97706', ink: '#FFFFFF' },
              { id: '303', x: 156, y: 104, fill: '#1B5E3C', ink: '#FFFFFF' },
              { id: '201', x: 20, y: 150, fill: '#D97706', ink: '#FFFFFF' },
              { id: '202', x: 88, y: 150, fill: '#2B3B33', ink: '#9DB3A7' },
              { id: '203', x: 156, y: 150, fill: '#1B5E3C', ink: '#FFFFFF' },
              { id: '101', x: 20, y: 196, fill: '#2B3B33', ink: '#9DB3A7' },
              { id: '102', x: 88, y: 196, fill: '#2B3B33', ink: '#9DB3A7' },
              { id: '103', x: 156, y: 196, fill: '#C25934', ink: '#FFFFFF' },
            ].map((f) => (
              <g key={f.id}>
                <rect
                  x={f.x}
                  y={f.y}
                  width="60"
                  height="36"
                  rx="8"
                  fill={f.fill}
                  stroke={f.focus ? '#FDE68A' : 'none'}
                  strokeWidth={f.focus ? '2.5' : '0'}
                />
                <text
                  x={f.x + 30}
                  y={f.y + 23}
                  textAnchor="middle"
                  fill={f.ink}
                  fontSize="12.5"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {f.id}
                </text>
              </g>
            ))}
          </g>

          {/* Animated Flow Link */}
          <line x1="316" y1="234" x2="544" y2="234" stroke="#F59E0B" strokeWidth="3" strokeDasharray="8 6" />
          <g data-film="pulse" data-dist="228" className="packet-glow">
            <circle cx="316" cy="234" r="11" fill="#F59E0B" fillOpacity="0.32" />
            <circle cx="316" cy="234" r="5.5" fill="#FDE68A" stroke="#0A0F0C" strokeWidth="1.5" />
          </g>

          {/* Center Mini ERP Wrapper Badge */}
          <g transform="translate(430, 234)">
            <circle r="48" fill="#0F1B15" stroke="#F59E0B" strokeWidth="2.4" />
            <g data-film="spin">
              <circle r="37" stroke="#FDE68A" strokeWidth="2" strokeDasharray="8 6" />
            </g>
            <text x="0" y="-2" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              ERP
            </text>
            <text x="0" y="13" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              WRAPPER
            </text>
          </g>

          {/* Right: Live Flat A-402 Automated Action Card */}
          <g transform="translate(544, 122)" data-film="pop">
            <rect width="276" height="224" rx="22" fill="#13241B" stroke="#F59E0B" strokeWidth="2.2" />
            <text x="138" y="38" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              FLAT A-402 · LIVE STATE
            </text>
            <rect x="34" y="56" width="208" height="52" rx="14" fill={curProp.flat402} />
            <text x="138" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              {curProp.badge}
            </text>

            <rect x="34" y="128" width="208" height="68" rx="14" fill="#0B140F" stroke="#2D4A3B" />
            <text x="138" y="156" textAnchor="middle" fill="#8FB39F" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
              AUTO TRIGGERED
            </text>
            <text x="138" y="180" textAnchor="middle" fill="#6EE7B7" fontSize="15" fontWeight="700">
              {curProp.out}
            </text>
          </g>
        </>
      )}

      {/* ACT 04: MANUFACTURING SO -> CHALLAN */}
      {actId === 'mfg' && (
        <>
          <line x1="120" y1="150" x2="780" y2="150" stroke="#2D4538" strokeWidth="5" strokeLinecap="round" />
          <line x1="120" y1="150" x2="780" y2="150" stroke="#6EE7B7" strokeWidth="2.5" strokeDasharray="8 8" />

          <g data-film="pulse" data-dist="660" className="packet-glow">
            <circle cx="120" cy="150" r="14" fill="#F59E0B" fillOpacity="0.3" />
            <circle cx="120" cy="150" r="6.5" fill="#FDE68A" stroke="#0A0F0C" strokeWidth="2" />
          </g>

          {[
            { x: 120, code: 'SO #408', title: 'Order', accent: '#6EE7B7' },
            { x: 285, code: '420 kg', title: 'Raw Stock', accent: '#F97316' },
            { x: 450, code: 'Press #2', title: 'Production', accent: '#FDE68A' },
            { x: 615, code: '96.6%', title: 'QC Pass', accent: '#6EE7B7' },
            { x: 780, code: 'DC #194', title: 'Challan ✓', accent: '#10B981' },
          ].map((node) => (
            <g key={node.code} transform={`translate(${node.x}, 150)`} data-film="pop">
              <circle r="16" fill="#0E1913" stroke={node.accent} strokeWidth="3" />
              <rect x="-64" y="34" width="128" height="104" rx="16" fill="#131F19" stroke={node.accent} strokeWidth="1.8" />
              <text x="0" y="72" textAnchor="middle" fill={node.accent} fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                {node.code}
              </text>
              <text x="0" y="102" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700">
                {node.title}
              </text>
            </g>
          ))}

          {/* Animated Output Bars */}
          <g transform="translate(300, 315)">
            {[
              { x: 0, h: 40, fill: '#1B5E3C' },
              { x: 52, h: 56, fill: '#2F7A53' },
              { x: 104, h: 68, fill: '#6EE7B7' },
              { x: 156, h: 48, fill: '#F59E0B' },
              { x: 208, h: 62, fill: '#10B981' },
              { x: 260, h: 72, fill: '#FDE68A' },
            ].map((b) => (
              <rect
                key={b.x}
                data-film="bar"
                x={b.x}
                y={72 - b.h}
                width="36"
                height={b.h}
                rx="6"
                fill={b.fill}
              />
            ))}
          </g>
        </>
      )}

      {/* ACT 05: 08:30 AM EXCEL AUTO MAIL */}
      {actId === 'excel' && (
        <>
          <line x1="255" y1="200" x2="365" y2="200" stroke="#6EE7B7" strokeWidth="3" strokeDasharray="7 6" />
          <line x1="535" y1="200" x2="645" y2="200" stroke="#F59E0B" strokeWidth="3" strokeDasharray="7 6" />

          <g data-film="pulse" data-dist="110" className="packet-glow">
            <circle cx="255" cy="200" r="10" fill="#6EE7B7" fillOpacity="0.28" />
            <circle cx="255" cy="200" r="5" fill="#6EE7B7" stroke="#0A0F0C" strokeWidth="1.5" />
          </g>
          <g data-film="pulse" data-dist="110" className="packet-glow">
            <circle cx="535" cy="200" r="10" fill="#FDE68A" fillOpacity="0.32" />
            <circle cx="535" cy="200" r="5" fill="#FDE68A" stroke="#0A0F0C" strokeWidth="1.5" />
          </g>

          {/* Left: 6 Locked Sheets */}
          <g transform="translate(55, 96)" data-film="pop">
            <rect width="200" height="208" rx="20" fill="#131F19" stroke="#6EE7B7" strokeWidth="2" />
            <rect width="200" height="42" rx="20" fill="#1B5E3C" />
            <text x="100" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              6 EXCEL SHEETS
            </text>
            {[62, 106, 150].map((y) => (
              <g key={y} transform={`translate(22, ${y})`}>
                <rect width="48" height="28" rx="6" fill="#1B5E3C" fillOpacity="0.5" />
                <rect x="56" width="48" height="28" rx="6" fill="#22352B" />
                <rect x="112" width="44" height="28" rx="6" fill="#F59E0B" fillOpacity="0.35" />
              </g>
            ))}
          </g>

          {/* Center: 08:30 AM Trigger Clock */}
          <g transform="translate(450, 200)" data-film="pop">
            <circle r="86" fill="#0E1913" stroke="#F59E0B" strokeWidth="2.5" />
            <g data-film="spin">
              <circle r="68" stroke="#FDE68A" strokeWidth="2.5" strokeDasharray="10 8" />
            </g>
            <circle r="48" fill="#D97706" />
            <text x="0" y="-2" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              08:30
            </text>
            <text x="0" y="18" textAnchor="middle" fill="#141D18" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              AM AUTO
            </text>
          </g>

          {/* Right: Inbox Envelope Sent */}
          <g transform="translate(645, 96)" data-film="pop">
            <rect width="200" height="208" rx="20" fill="#1B1612" stroke="#F97316" strokeWidth="2" />
            <rect width="200" height="42" rx="20" fill="#C25934" />
            <text x="100" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              PDF BRIEF SENT
            </text>
            <rect x="30" y="68" width="140" height="94" rx="14" fill="#121815" stroke="#F97316" strokeWidth="2.2" />
            <path d="M35 74 L100 122 L165 74" stroke="#FDE68A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="164" cy="70" r="18" fill="#10B981" />
            <path d="M156 70 L162 76 L172 64" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <text x="100" y="188" textAnchor="middle" fill="#6EE7B7" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              0 MANUAL COPY
            </text>
          </g>
        </>
      )}

      {/* ACT 06: WHATSAPP BOT & CLOUD */}
      {actId === 'bot' && (
        <>
          <line x1="340" y1="200" x2="560" y2="200" stroke="#34D399" strokeWidth="3" strokeDasharray="8 6" />
          <g data-film="pulse" data-dist="220" className="packet-glow">
            <circle cx="340" cy="200" r="11" fill="#34D399" fillOpacity="0.32" />
            <circle cx="340" cy="200" r="5.5" fill="#6EE7B7" stroke="#0A0F0C" strokeWidth="1.5" />
          </g>

          {/* Left: WhatsApp Chat Screen */}
          <g transform="translate(80, 72)" data-film="pop">
            <rect width="260" height="256" rx="24" fill="#101B15" stroke="#25D366" strokeWidth="2.2" />
            <rect width="260" height="46" rx="24" fill="#1B5E3C" />
            <text x="130" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              WHATSAPP OPS BOT
            </text>

            <rect x="22" y="68" width="168" height="44" rx="14" fill="#1E2F26" />
            <text x="106" y="95" textAnchor="middle" fill="#FDE68A" fontSize="13.5" fontWeight="700">
              “Flat 402 due?”
            </text>

            <rect x="52" y="130" width="186" height="58" rx="14" fill="#25D366" />
            <text x="145" y="155" textAnchor="middle" fill="#0A140F" fontSize="13" fontWeight="700">
              ₹8.2 L · 5th Slab
            </text>
            <text x="145" y="175" textAnchor="middle" fill="#0A140F" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              Verified · 1.2s ✓
            </text>

            <text x="130" y="226" textAnchor="middle" fill="#6EE7B7" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              ROLE-CHECKED · ZERO GUESSING
            </text>
          </g>

          {/* Right: Managed Cloud Edge */}
          <g transform="translate(560, 72)" data-film="pop">
            <rect width="260" height="256" rx="24" fill="#121C17" stroke="#6EE7B7" strokeWidth="2.2" />
            <rect width="260" height="46" rx="24" fill="#141D18" />
            <circle cx="30" cy="23" r="5" fill="#F97316" />
            <circle cx="48" cy="23" r="5" fill="#FDE68A" />
            <circle cx="66" cy="23" r="5" fill="#34D399" />
            <text x="160" y="28" textAnchor="middle" fill="#6EE7B7" fontSize="12.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              CLOUD · HTTPS
            </text>

            <g transform="translate(130, 148)">
              <circle r="62" fill="#0B140F" stroke="#34D399" strokeWidth="2" />
              <g data-film="spin">
                <circle r="48" stroke="#6EE7B7" strokeWidth="2.2" strokeDasharray="10 7" />
              </g>
              <text x="0" y="-2" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                99.9%
              </text>
              <text x="0" y="18" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                AUTO-SSL
              </text>
            </g>
          </g>
        </>
      )}

      {/* ACT 07: 4-WEEK GO-LIVE FINALE */}
      {actId === 'launch' && (
        <>
          <path
            d="M120 230 Q 450 65 780 230"
            stroke="#24382D"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M120 230 Q 450 65 780 230"
            stroke="#FDE68A"
            strokeWidth="3"
            strokeDasharray="10 8"
            fill="none"
          />

          {[
            { x: 140, y: 220, w: 'W1', t: 'Sync', c: '#6EE7B7' },
            { x: 345, y: 155, w: 'W2', t: 'Build', c: '#FDE68A' },
            { x: 555, y: 155, w: 'W3', t: 'Alerts', c: '#F97316' },
            { x: 760, y: 220, w: 'W4', t: 'LIVE ✓', c: '#10B981' },
          ].map((node) => (
            <g key={node.w} transform={`translate(${node.x}, ${node.y})`} data-film="pop">
              <circle r="42" fill="#111E17" stroke={node.c} strokeWidth="2.6" />
              <text x="0" y="-4" textAnchor="middle" fill={node.c} fontSize="16" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                {node.w}
              </text>
              <text x="0" y="17" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">
                {node.t}
              </text>
            </g>
          ))}

          <g transform="translate(450, 316)" data-film="pop">
            <text x="0" y="0" textAnchor="middle" fill="#6EE7B7" fontSize="15" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              DAY 28 · YOUR BUSINESS RUNS ON AUTOPILOT
            </text>
          </g>
        </>
      )}
    </svg>
  );
}

export function NhurdelInteractiveFilm({ onNavigate }: NhurdelInteractiveFilmProps) {
  const [actIdx, setActIdx] = useState(0);
  const [actElapsed, setActElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [soundOn, setSoundOn] = useState(true);
  const [snapped, setSnapped] = useState(false);
  const [beatIndex, setBeatIndex] = useState(0);
  const [ripples, setRipples] = useState<RippleItem[]>([]);

  const stageRef = useRef<HTMLDivElement>(null);
  const rippleIdRef = useRef(0);
  const { openDiscoveryChat } = useDiscoveryChat();

  const currentAct = FILM_ACTS[actIdx];

  // Auto-snap Act 01 halfway through so even passive viewers see "The Click" happen!
  useEffect(() => {
    if (currentAct.id === 'click') {
      setSnapped(false);
      if (prefersReducedMotion()) {
        setSnapped(true);
        return;
      }
      const autoSnap = window.setTimeout(() => {
        setSnapped(true);
      }, 3200);
      return () => window.clearTimeout(autoSnap);
    }
    setSnapped(true);
  }, [currentAct.id, actIdx]);

  // Smooth film playhead ticker (100ms precision)
  useEffect(() => {
    if (!isPlaying || prefersReducedMotion()) return;
    const interval = window.setInterval(() => {
      setActElapsed((prev) => {
        const next = prev + 0.1;
        if (next >= currentAct.durationSec) {
          setActIdx((curr) => (curr + 1) % FILM_ACTS.length);
          setBeatIndex(0);
          return 0;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [isPlaying, currentAct.durationSec]);

  // Sub-beat stepper for Act 03 (Property Seller 6-stage animation inside the film)
  useEffect(() => {
    if (!isPlaying || prefersReducedMotion()) return;
    const beatTimer = window.setInterval(() => {
      setBeatIndex((b) => b + 1);
    }, 1900);
    return () => window.clearInterval(beatTimer);
  }, [isPlaying, actIdx]);

  const jumpToAct = useCallback((nextIdx: number, playAudio = true) => {
    const wrapped = (nextIdx + FILM_ACTS.length) % FILM_ACTS.length;
    setActIdx(wrapped);
    setActElapsed(0);
    setBeatIndex(0);
    if (playAudio) {
      if (wrapped === FILM_ACTS.length - 1) {
        filmAudio.playChime();
      } else {
        filmAudio.playChapterCue(wrapped);
      }
    }
  }, []);

  const handleStageClick = (e: MouseEvent<HTMLDivElement>) => {
    // Ignore clicks on buttons inside the stage
    if ((e.target as HTMLElement).closest('button')) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const id = ++rippleIdRef.current;
    setRipples((prev) => [...prev.slice(-3), { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 650);

    filmAudio.playClick();

    // Tactile interaction: Act 01 snaps chaos -> order; Act 03 steps flat status; others advance beat/chapter
    if (currentAct.id === 'click' && !snapped) {
      setSnapped(true);
      filmAudio.playChime();
    } else if (currentAct.id === 'property') {
      setBeatIndex((b) => b + 1);
    } else {
      jumpToAct(actIdx + 1, true);
    }
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    filmAudio.setEnabled(next);
    if (next) filmAudio.playClick();
  };

  const totalElapsed = useMemo(() => {
    let prior = 0;
    for (let i = 0; i < actIdx; i++) {
      prior += FILM_ACTS[i].durationSec;
    }
    return prior + actElapsed;
  }, [actIdx, actElapsed]);

  return (
    <section
      id="main-dashboard-preview"
      aria-label="Interactive Nhurdel brand film"
      className="flex min-h-[calc(100dvh-4.1rem)] w-full flex-col border-b border-[#1E2B24] bg-[#0B120E] text-[#F6F2E8]"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-3 py-3 sm:px-6 sm:py-5">
        {/* TOP FILM BAR: Minimal Act Index + Timecode + Audio/Replay */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="tabular-nums-mono text-xs font-bold shrink-0"
              style={{ color: currentAct.accent }}
            >
              {currentAct.number} / 0{FILM_ACTS.length}
            </span>
            <span className="h-3 w-[1px] bg-white/20 shrink-0" aria-hidden="true" />
            <h1 className="font-display text-sm sm:text-base font-bold tracking-tight text-white truncate">
              {currentAct.label}
            </h1>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span className="tabular-nums-mono hidden sm:inline text-xs text-[#8FB39F]">
              {formatTimecode(totalElapsed)} / {formatTimecode(TOTAL_SECONDS)}
            </span>

            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundOn ? 'Mute film audio' : 'Unmute film audio'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/10"
            >
              {soundOn ? (
                <Volume2 className="h-4 w-4 text-[#6EE7B7]" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4 text-[#8CA698]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setIsPlaying(true);
                jumpToAct(0, true);
              }}
              aria-label="Replay interactive film from Act 01"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/10"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* CENTER INTERACTIVE CODE-RENDERED CINEMA STAGE (Tap/Click to interact!) */}
        <div
          ref={stageRef}
          onClick={handleStageClick}
          role="region"
          aria-label="Tap anywhere to interact with the animation"
          className="relative my-2.5 flex flex-1 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/12 bg-[radial-gradient(circle_at_50%_40%,rgba(27,94,60,0.22),rgba(10,16,13,0.98)_70%)] p-2 sm:p-4 select-none"
        >
          {/* Click / Tap Luminous Ripple Feedback */}
          {ripples.map((r) => (
            <span
              key={r.id}
              aria-hidden="true"
              className="pointer-events-none absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#FDE68A]/80 animate-ping"
              style={{ left: r.x, top: r.y, animationDuration: '600ms' }}
            />
          ))}

          {/* Live Animated Browser-Rendered Visual Canvas */}
          <div className="flex w-full flex-1 items-center justify-center">
            <CinemaSceneCanvas
              key={currentAct.id}
              actId={currentAct.id}
              snapped={snapped}
              beatIndex={beatIndex}
            />
          </div>

          {/* Single Crisp Cinematic Subtitle Beat + Contextual Direct Action */}
          <div className="mt-2 flex w-full flex-col items-center gap-3 px-2 pb-1 text-center">
            <p
              key={`${currentAct.id}-cap`}
              className="animate-projector-reveal max-w-xl font-display text-base sm:text-xl lg:text-2xl font-bold tracking-tight text-white"
            >
              {currentAct.caption}
            </p>

            {/* Primary Finale or Active Module Action */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {currentAct.id === 'launch' ? (
                <button
                  type="button"
                  onClick={() => openDiscoveryChat('Custom Automation')}
                  className="btn-creative inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#C25934] px-5 py-2.5 text-sm font-bold text-white shadow-lg hover:bg-[#A54725]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Book 1-Hr Discovery</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                currentAct.targetRoute && (
                  <button
                    type="button"
                    onClick={() => onNavigate(currentAct.targetRoute!)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white backdrop-blur-xs hover:bg-white/18"
                  >
                    <span>Explore {currentAct.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#FDE68A]" aria-hidden="true" />
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        {/* BOTTOM FILM SCRUBBER & TRANSPORT BAR (Mobile Thumb-Friendly) */}
        <div className="space-y-2.5">
          {/* 7-Chapter Interactive Timeline Scrubber */}
          <div
            role="tablist"
            aria-label="Interactive film chapters"
            className="grid grid-cols-7 gap-1.5 sm:gap-2"
          >
            {FILM_ACTS.map((act, idx) => {
              const isPast = idx < actIdx;
              const isCurrent = idx === actIdx;
              const fillRatio = isPast
                ? 1
                : isCurrent
                  ? Math.min(1, actElapsed / act.durationSec)
                  : 0;

              return (
                <button
                  key={act.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Act ${act.number}: ${act.label}`}
                  onClick={() => jumpToAct(idx, true)}
                  className="group flex flex-col gap-1.5 py-1 text-left focus-visible:outline-2 focus-visible:outline-[#FDE68A]"
                >
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full origin-left rounded-full transition-transform duration-100"
                      style={{
                        transform: `scaleX(${fillRatio})`,
                        backgroundColor: isCurrent ? act.accent : '#6EE7B7',
                      }}
                    />
                  </div>
                  <span
                    className={`hidden sm:block truncate tabular-nums-mono text-[10px] font-semibold transition-colors ${
                      isCurrent
                        ? 'text-white'
                        : 'text-[#7F988A] group-hover:text-white'
                    }`}
                  >
                    {act.number} · {act.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Transport Controls + Subtle Tap Hint */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => jumpToAct(actIdx - 1, true)}
                aria-label="Previous chapter"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/12"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  filmAudio.playClick();
                  setIsPlaying((p) => !p);
                }}
                aria-label={isPlaying ? 'Pause film' : 'Play film'}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-white px-3.5 text-xs font-bold text-[#0B120E] hover:bg-[#FDE68A]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Play</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => jumpToAct(actIdx + 1, true)}
                aria-label="Next chapter"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/12"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <span className="tabular-nums-mono text-[11px] text-[#8FB39F]">
              Tap stage to click · Sample data
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
