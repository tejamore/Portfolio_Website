import {
  InteractiveStageRunner,
  PipelineSubSiteShell,
  type PipelineStep,
} from '../components/PipelineSubSiteShell';
import { type SiteRoute } from '../components/ProposalHeader';

interface WebCloudPageProps {
  showTechnical: boolean;
  onNavigate: (route: SiteRoute) => void;
}

const WEB_CLOUD_STEPS: PipelineStep[] = [
  {
    num: '01',
    stageTag: 'Stage 1 → 3',
    label: 'Live Data Sync',
    source: 'In-House ERP Catalog / Units',
    engine: 'PostgreSQL Cloud Replica',
    output: 'Always Up-to-Date Web Data',
  },
  {
    num: '02',
    stageTag: 'Stage 4A',
    label: 'Fast Web Portal',
    source: 'React + Vite Production Build',
    engine: 'Nginx + SSL + CDN Caching',
    output: '< 1.2s Load on Mobile 4G',
  },
  {
    num: '03',
    stageTag: 'Stage 4B',
    label: 'Lead Capture',
    source: 'Buyer / Client Portal Click',
    engine: 'Instant Webhook Validation',
    output: 'WhatsApp + Sheet Logged',
  },
  {
    num: '04',
    stageTag: 'Stage 4B',
    label: 'Managed Cloud',
    source: 'EC2 / VPS Monitoring',
    engine: 'Automated SSL & Daily Backup',
    output: '99.9% Uptime & Health Alerts',
  },
];

function WebCloudVisual({ activeIdx }: { activeIdx: number }) {
  const cards = [
    { x: 24, tag: 'STAGE 3 DB', title: 'Cloud Postgres', sub: 'Synced Inventory' },
    { x: 238, tag: 'STAGE 4A WEB', title: 'Client Portal', sub: 'HTTPS · < 1.2s' },
    { x: 452, tag: 'STAGE 4B LEAD', title: 'WhatsApp Ping', sub: 'Pre-Filled Details' },
    { x: 666, tag: 'CLOUD OPS', title: 'Auto Backups', sub: 'SSL + Uptime Bot' },
  ];

  return (
    <svg
      viewBox="0 0 880 210"
      fill="none"
      role="img"
      aria-label="Web portals and managed cloud hosting 4-stage architecture"
      className="h-auto w-full"
    >
      {cards.map((c, idx) => {
        const active = idx === activeIdx;
        const done = idx < activeIdx;
        return (
          <g key={c.title}>
            {idx > 0 && (
              <line
                x1={c.x - 24}
                y1="106"
                x2={c.x - 2}
                y2="106"
                stroke={idx <= activeIdx ? '#2563EB' : '#94A3B8'}
                strokeWidth="2.6"
              />
            )}
            <rect
              x={c.x}
              y="32"
              width="190"
              height="148"
              rx="16"
              fill={active ? '#0F172A' : done ? '#EFF6FF' : '#FFFFFF'}
              stroke={active ? '#2563EB' : done ? '#3B82F6' : '#CBD5E1'}
              strokeWidth={active ? 2.4 : 1.6}
            />
            <text
              x={c.x + 95}
              y="64"
              textAnchor="middle"
              fill={active ? '#38BDF8' : '#2563EB'}
              fontSize="10"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
            >
              {c.tag}
            </text>
            <text
              x={c.x + 95}
              y="102"
              textAnchor="middle"
              fill={active ? '#FFFFFF' : '#0F172A'}
              fontSize="16"
              fontWeight="700"
              fontFamily="Space Grotesk, sans-serif"
            >
              {c.title}
            </text>
            <text
              x={c.x + 95}
              y="136"
              textAnchor="middle"
              fill={active ? '#93C5FD' : '#64748B'}
              fontSize="11"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
            >
              {c.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function WebCloudPage({ onNavigate }: WebCloudPageProps) {
  return (
    <PipelineSubSiteShell
      stageBadge="Stage 3 → Stage 4A/4B · Web & Cloud"
      title="Web Portals & Managed Cloud Hosting"
      subtitle="Fast mobile-first business portals connected directly to your Stage 3 PostgreSQL warehouse and Stage 4B alerts."
      defaultOffering="Web Dev & Cloud Hosting"
      onNavigate={onNavigate}
    >
      <InteractiveStageRunner
        kicker="Production Web & Cloud Pipeline"
        heading="Live Warehouse Data → Fast HTTPS Portal → Instant Alerts"
        steps={WEB_CLOUD_STEPS}
        renderVisual={(idx) => <WebCloudVisual activeIdx={idx} />}
      />
    </PipelineSubSiteShell>
  );
}
