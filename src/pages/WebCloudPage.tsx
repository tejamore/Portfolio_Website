import { useEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { type SiteRoute } from '../components/ProposalHeader';
import {
  WorkflowDetailStrip,
  type DataProblemSolutionItem,
} from '../components/WorkflowDetailStrip';
import { SceneWebCloud } from '../scenes/SceneWebCloud';
import { Scene11NextStep } from '../scenes/Scene11NextStep';

interface WebCloudPageProps {
  showTechnical: boolean;
  onNavigate: (route: SiteRoute) => void;
}

const WEB_CLOUD_WORKFLOW_ITEMS: DataProblemSolutionItem[] = [
  {
    number: '01',
    problem: 'Outdated slow websites fail to convert mobile visitors & buyers',
    workflow:
      'Custom React/Next.js web apps built around your actual products, services, and enquiry flow — deployed on edge CDN hosting.',
    outcome: 'Fast mobile-first business presence with instant enquiry capture',
    accent: 'green',
  },
  {
    number: '02',
    problem: 'Website enquiries get buried in email inboxes with no follow-up',
    workflow:
      'Every contact, quote, or booking form syncs automatically into Google Sheets, CRM, WhatsApp alerts, or your ERP wrapper.',
    outcome: 'Zero missed leads — sales receives structured details immediately',
    accent: 'amber',
  },
  {
    number: '03',
    problem: 'Shared hosting crashes during campaigns or breaks after updates',
    workflow:
      'Containerized cloud hosting with automated SSL certificates, traffic auto-scaling, health checks, and one-click rollback.',
    outcome: 'Reliable always-on cloud infrastructure without manual server babysitting',
    accent: 'terracotta',
  },
  {
    number: '04',
    problem: 'Off-the-shelf templates cannot support customer or dealer portals',
    workflow:
      'Modular full-stack web architecture lets you start with a brand site and add logins, order tracking, bookings, or dashboards anytime.',
    outcome: 'One scalable web platform built to grow across every business unit',
    accent: 'green',
  },
];

export function WebCloudPage({ showTechnical, onNavigate }: WebCloudPageProps) {
  const stackSvgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = stackSvgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const line = svg.querySelector('[data-cloud-line]');
      const pkt = svg.querySelector('[data-cloud-pkt]');
      const cards = svg.querySelectorAll('[data-cloud-card]');
      const layers = svg.querySelectorAll('[data-cloud-layer]');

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
          cards,
          { y: 12, opacity: 0.3 },
          { y: 0, opacity: 1, stagger: 0.16, duration: 0.35, ease: 'power2.out' },
          0.08
        )
        .fromTo(
          layers,
          { x: -10, opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.14, duration: 0.35, ease: 'power2.out' },
          0.45
        );
    }, stackSvgRef);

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
              <p className="tabular-nums-mono text-[11px] font-semibold text-[#1B5E3C]">
                SUB-SITE 04 · WEB DEVELOPMENT &amp; CLOUD HOSTING
              </p>
              <p className="text-xs text-[#526058]">
                Websites, portals &amp; managed cloud apps built for all types of business
              </p>
            </div>
          </div>

          <span className="tabular-nums-mono text-xs text-[#6B766F]">
            Sample data · Hands-free scroll animation
          </span>
        </div>
      </div>

      {/* Primary Scroll-Scrubbed Visual: All Businesses -> Managed Cloud -> Live Web App */}
      <SceneWebCloud showTechnical={showTechnical} presentationMode={false} />

      {/* Secondary Visual: What We Build for Every Business Type + Managed Cloud Stack */}
      <section className="border-b border-[#DFD7C8] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 xl:pr-44">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#1B5E3C]">
                All-Business Web Blueprint
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#18221D]">
                Any business model, one reliable cloud stack.
              </h2>
            </div>
            <span className="tabular-nums-mono text-xs text-[#6B766F]">Sample data</span>
          </div>

          <div className="mt-6 rounded-2xl border border-[#DFD7C8] bg-white p-3 sm:p-5">
            <svg
              ref={stackSvgRef}
              viewBox="0 0 840 316"
              fill="none"
              role="img"
              aria-label="Scroll-animated diagram mapping four business web archetypes to a managed cloud infrastructure layer with custom domains, auto-scaling, database backups, and lead automation"
              className="h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
            >
              <line x1="90" y1="88" x2="730" y2="88" stroke="#DFD7C8" strokeWidth="3" />
              <line
                data-cloud-line
                x1="90"
                y1="88"
                x2="730"
                y2="88"
                stroke="#1B5E3C"
                strokeWidth="3"
              />

              {[
                {
                  x: 24,
                  code: 'TYPE 01',
                  title: 'Business Websites',
                  sub: 'Corporate, local & B2B',
                  fill: '#FFFFFF',
                  stroke: '#C5BBA8',
                },
                {
                  x: 226,
                  code: 'TYPE 02',
                  title: 'Catalog & Booking',
                  sub: 'Retail, clinics & services',
                  fill: '#FEF3C7',
                  stroke: '#D97706',
                },
                {
                  x: 428,
                  code: 'TYPE 03',
                  title: 'Dealer & Client Portals',
                  sub: 'Orders, invoices & status',
                  fill: '#E8F1EC',
                  stroke: '#1B5E3C',
                },
                {
                  x: 630,
                  code: 'TYPE 04',
                  title: 'Custom Web Apps',
                  sub: 'Workflows & cloud SaaS',
                  fill: '#F9ECE6',
                  stroke: '#C25934',
                },
              ].map((card) => (
                <g key={card.code} data-cloud-card transform={`translate(${card.x}, 42)`}>
                  <rect width="186" height="92" rx="11" fill={card.fill} stroke={card.stroke} strokeWidth="1.6" />
                  <text x="14" y="25" fill="#526058" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    {card.code}
                  </text>
                  <text x="14" y="49" fill="#18221D" fontSize="13.5" fontWeight="700">
                    {card.title}
                  </text>
                  <text x="14" y="70" fill="#526058" fontSize="10.5">
                    {card.sub}
                  </text>
                </g>
              ))}

              <g data-cloud-pkt className="packet-glow">
                <circle cx="90" cy="88" r="11" fill="#C25934" fillOpacity="0.22" />
                <circle cx="90" cy="88" r="5" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.6" />
              </g>

              {/* Managed Cloud Infrastructure Strip */}
              <g transform="translate(24, 160)">
                <rect width="792" height="134" rx="11" fill="#18221D" />
                <text x="18" y="26" fill="#FDE68A" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                  MANAGED CLOUD HOSTING INCLUDED (ALL BUSINESS TIERS)
                </text>

                {[
                  {
                    y: 42,
                    tag: 'DOMAIN + SSL',
                    detail: 'Custom business domain, DNS routing & auto-renewed HTTPS security',
                    status: 'MANAGED',
                  },
                  {
                    y: 72,
                    tag: 'CLOUD RUN / CDN',
                    detail: 'Global edge caching & auto-scaling containers for consistent speed',
                    status: 'AUTO-SCALE',
                  },
                  {
                    y: 102,
                    tag: 'DB + AUTOMATION',
                    detail: 'Nightly cloud backups + forms wired directly into Sheets, Mail, or ERP',
                    status: 'SYNCED',
                  },
                ].map((row) => (
                  <g key={row.tag} data-cloud-layer transform={`translate(18, ${row.y})`}>
                    <rect width="756" height="22" rx="4" fill="#23312A" />
                    <text x="12" y="15" fill="#FDE68A" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                      {row.tag}
                    </text>
                    <text x="142" y="15" fill="#FFFFFF" fontSize="10.5">
                      {row.detail}
                    </text>
                    <text x="668" y="15" fill="#6EE7B7" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                      {row.status}
                    </text>
                  </g>
                ))}
              </g>
            </svg>

            {showTechnical && (
              <p className="mt-3 rounded-lg border border-[#EFEAE0] bg-[#FAF8F3] px-3.5 py-2.5 tabular-nums-mono text-xs text-[#3D4A43]">
                IT Specs: Built with React / TypeScript / Node.js, deployed via Git CI/CD to Cloud Run, AWS, or Cloudflare Pages with managed PostgreSQL/Firestore, automated TLS certificates, and webhook integrations into existing business tools.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Workflow Details */}
      <WorkflowDetailStrip
        sectionLabel="Web & Cloud Workflow Details"
        heading="How we launch fast, reliable web systems for any business."
        items={WEB_CLOUD_WORKFLOW_ITEMS}
      />

      <div id="book-discovery">
        <Scene11NextStep
          showTechnical={showTechnical}
          presentationMode={false}
          defaultOffering="Web Dev & Cloud Hosting"
        />
      </div>
    </div>
  );
}
