import { useEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { type SiteRoute } from '../components/ProposalHeader';
import {
  WorkflowDetailStrip,
  type DataProblemSolutionItem,
} from '../components/WorkflowDetailStrip';
import { SceneChatbot } from '../scenes/SceneChatbot';
import { Scene11NextStep } from '../scenes/Scene11NextStep';

interface ChatbotPageProps {
  showTechnical: boolean;
  onNavigate: (route: SiteRoute) => void;
}

const CHATBOT_WORKFLOW_ITEMS: DataProblemSolutionItem[] = [
  {
    number: '01',
    problem: 'Field sales & plant managers wait hours for simple status replies',
    workflow:
      'Staff message the WhatsApp or Web chatbot directly for Sales Order status, Delivery Challan numbers, stock counts, or free plots.',
    outcome: 'Instant verified answers in under 2 seconds without calling office',
    accent: 'terracotta',
  },
  {
    number: '02',
    problem: 'Sharing spreadsheets on WhatsApp leaks restricted figures',
    workflow:
      'Every sender phone number is authenticated against a role matrix before any query executes, exposing only authorized fields.',
    outcome: 'Sales sees free plots; directors see margins & full collections',
    accent: 'green',
  },
  {
    number: '03',
    problem: 'Generic AI chatbots invent numbers or misread ledger totals',
    workflow:
      'User questions route into deterministic read-only queries against your synced ERP database or Google Sheet with exact record citations.',
    outcome: '100% database-backed figures with zero invented numbers',
    accent: 'amber',
  },
  {
    number: '04',
    problem: 'Site engineers & dispatch clerks send unstructured text updates',
    workflow:
      'Guided chat prompts capture dispatch confirmations, site photos, or follow-up remarks and log them cleanly into your central sheet or DB.',
    outcome: 'Clean structured records captured straight from mobile chat',
    accent: 'green',
  },
];

export function ChatbotPage({ showTechnical, onNavigate }: ChatbotPageProps) {
  const authSvgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = authSvgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const pathLine = svg.querySelector('[data-bot-line]');
      const pkt = svg.querySelector('[data-bot-pkt]');
      const nodes = svg.querySelectorAll('[data-bot-node]');
      const roles = svg.querySelectorAll('[data-bot-role]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: svg,
          start: 'top 78%',
          end: 'center 40%',
          scrub: 0.75,
        },
      });

      tl.fromTo(
        pathLine,
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 1, ease: 'none' },
        0
      )
        .fromTo(pkt, { x: 0 }, { x: 640, duration: 1, ease: 'none' }, 0)
        .fromTo(
          nodes,
          { y: 12, opacity: 0.3 },
          { y: 0, opacity: 1, stagger: 0.2, duration: 0.35, ease: 'power2.out' },
          0.08
        )
        .fromTo(
          roles,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.14, duration: 0.35, ease: 'power2.out' },
          0.45
        );
    }, authSvgRef);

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
              <p className="tabular-nums-mono text-[11px] font-semibold text-[#C25934]">
                SUB-SITE 03 · OPERATIONS CHATBOT
              </p>
              <p className="text-xs text-[#526058]">
                Role-checked WhatsApp &amp; Web queries connected to live ERP &amp; Excel data
              </p>
            </div>
          </div>

          <span className="tabular-nums-mono text-xs text-[#6B766F]">
            Sample data · Hands-free scroll animation
          </span>
        </div>
      </div>

      {/* Primary Scroll-Scrubbed Visual: Live Data Sources -> Bot API -> WhatsApp Q&A */}
      <SceneChatbot showTechnical={showTechnical} presentationMode={false} />

      {/* Secondary Visual: Role-Authenticated Query Gate & Deterministic Lookup */}
      <section className="border-b border-[#DFD7C8] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 xl:pr-44">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#C25934]">
                Role-Checked Lookup Pipeline
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#18221D]">
                Right data to the right person, zero guesswork.
              </h2>
            </div>
            <span className="tabular-nums-mono text-xs text-[#6B766F]">Sample data</span>
          </div>

          <div className="mt-6 rounded-2xl border border-[#DFD7C8] bg-white p-3 sm:p-5">
            <svg
              ref={authSvgRef}
              viewBox="0 0 840 310"
              fill="none"
              role="img"
              aria-label="Scroll-animated chatbot security pipeline showing WhatsApp query passing phone role authentication, deterministic ERP or Excel lookup, and returning a cited answer under two seconds"
              className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
            >
              <line x1="90" y1="88" x2="730" y2="88" stroke="#DFD7C8" strokeWidth="3" />
              <line
                data-bot-line
                x1="90"
                y1="88"
                x2="730"
                y2="88"
                stroke="#1B5E3C"
                strokeWidth="3"
              />

              {[
                { x: 24, code: '01 · MESSAGE', title: 'WhatsApp / Web', sub: '“SO #408 challan?”', fill: '#FFFFFF', stroke: '#C5BBA8' },
                { x: 226, code: '02 · ROLE GATE', title: 'Phone Whitelist', sub: 'Verify user scope', fill: '#F9ECE6', stroke: '#C25934' },
                { x: 428, code: '03 · QUERY', title: 'Read-Only Lookup', sub: 'Local DB / Sheet', fill: '#E8F1EC', stroke: '#1B5E3C' },
                { x: 630, code: '04 · REPLY', title: 'Cited Answer', sub: 'Delivered in < 2s', fill: '#18221D', stroke: '#18221D', dark: true },
              ].map((n) => (
                <g key={n.code} data-bot-node transform={`translate(${n.x}, 42)`}>
                  <rect width="186" height="92" rx="11" fill={n.fill} stroke={n.stroke} strokeWidth="1.6" />
                  <text
                    x="14"
                    y="25"
                    fill={n.dark ? '#FDE68A' : '#526058'}
                    fontSize="9.5"
                    fontWeight="700"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {n.code}
                  </text>
                  <text
                    x="14"
                    y="49"
                    fill={n.dark ? '#FFFFFF' : '#18221D'}
                    fontSize="13.5"
                    fontWeight="700"
                  >
                    {n.title}
                  </text>
                  <text
                    x="14"
                    y="70"
                    fill={n.dark ? '#B8D4C5' : '#526058'}
                    fontSize="10.5"
                  >
                    {n.sub}
                  </text>
                </g>
              ))}

              <g data-bot-pkt className="packet-glow">
                <circle cx="90" cy="88" r="11" fill="#C25934" fillOpacity="0.22" />
                <circle cx="90" cy="88" r="5" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.6" />
              </g>

              {/* 3 Role Scope Cards */}
              <g transform="translate(24, 160)">
                {[
                  {
                    x: 0,
                    role: 'DIRECTOR ROLE',
                    color: '#1B5E3C',
                    line1: 'Full collections & overdue totals',
                    line2: 'Plant dispatch summary & alerts',
                  },
                  {
                    x: 270,
                    role: 'DISPATCH / PLANT ROLE',
                    color: '#B45309',
                    line1: 'Sales Order → Challan status',
                    line2: 'Low raw-material stock checks',
                  },
                  {
                    x: 540,
                    role: 'SALES FIELD ROLE',
                    color: '#C25934',
                    line1: 'Available & hold plot availability',
                    line2: 'No access to cost or ledger margins',
                  },
                ].map((r) => (
                  <g key={r.role} data-bot-role transform={`translate(${r.x}, 0)`}>
                    <rect width="252" height="122" rx="11" fill="#FFFFFF" stroke="#DFD7C8" strokeWidth="1.4" />
                    <rect width="252" height="30" rx="11" fill="#F8F5EE" />
                    <text
                      x="14"
                      y="20"
                      fill={r.color}
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {r.role}
                    </text>
                    <text x="14" y="60" fill="#18221D" fontSize="11.5" fontWeight="600">
                      {r.line1}
                    </text>
                    <text x="14" y="86" fill="#526058" fontSize="11">
                      {r.line2}
                    </text>
                    <text x="14" y="109" fill="#6B766F" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                      Sample scope · Logged query
                    </text>
                  </g>
                ))}
              </g>
            </svg>

            {showTechnical && (
              <p className="mt-3 rounded-lg border border-[#EFEAE0] bg-[#FAF8F3] px-3.5 py-2.5 tabular-nums-mono text-xs text-[#3D4A43]">
                IT Specs: Connects via official WhatsApp Cloud API webhook or internal web chat UI into parameterized read-only SQL views and Google Sheets API. Every query logs caller ID, timestamp, and matched view without exposing write credentials.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Workflow Details */}
      <WorkflowDetailStrip
        sectionLabel="Chatbot Workflow Details"
        heading="How we turn chat into a safe data window."
        items={CHATBOT_WORKFLOW_ITEMS}
      />

      <div id="book-discovery">
        <Scene11NextStep
          showTechnical={showTechnical}
          presentationMode={false}
          defaultOffering="Operations Chatbot"
        />
      </div>
    </div>
  );
}
