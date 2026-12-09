import { type SiteRoute } from '../components/ProposalHeader';
import {
  CinemaInteractivePipeline,
  CinemaSubSiteShell,
  type CinemaStep,
} from '../components/CinemaWorkflowShowcase';

interface WebCloudPageProps {
  showTechnical: boolean;
  onNavigate: (route: SiteRoute) => void;
}

const CLOUD_STEPS: CinemaStep[] = [
  {
    num: '01',
    label: 'Custom Web App',
    source: 'Any Business Sector',
    engine: 'Mobile-First UI',
    output: '< 1.2s Edge Load',
    accent: '#6EE7B7',
  },
  {
    num: '02',
    label: 'Managed Cloud',
    source: 'AWS / GCP / Edge',
    engine: 'Auto-SSL + CI/CD',
    output: '99.9% Always-On',
    accent: '#FDE68A',
  },
  {
    num: '03',
    label: 'Instant Lead Sync',
    source: 'Site Enquiries',
    engine: 'Webhook Router',
    output: 'WhatsApp + Sheet Live',
    accent: '#34D399',
  },
  {
    num: '04',
    label: 'Daily Backups',
    source: 'Encrypted Volumes',
    engine: 'Auto Restore Drill',
    output: 'Zero Data Loss ✓',
    accent: '#F97316',
  },
];

export function WebCloudPage({ onNavigate }: WebCloudPageProps) {
  return (
    <CinemaSubSiteShell
      indexCode="04 · WEB & CLOUD"
      title="Fast web apps on managed cloud."
      tagline="Websites, dealer portals, and booking flows with auto-SSL and instant lead sync."
      defaultOffering="Web Dev & Cloud Hosting"
      onNavigate={onNavigate}
    >
      <CinemaInteractivePipeline
        sectionCode="01 · Cloud Architecture"
        headline="Edge speed with zero maintenance headaches."
        steps={CLOUD_STEPS}
        renderVisual={(idx, step) => (
          <svg
            viewBox="0 0 840 240"
            fill="none"
            role="img"
            aria-label="Web development and managed cloud hosting architecture"
            className="h-auto w-full"
          >
            <path d="M0 120 H840" stroke="#18241E" strokeWidth="1" />
            <line x1="230" y1="120" x2="345" y2="120" stroke="#6EE7B7" strokeWidth="3" strokeDasharray="7 6" />
            <line x1="495" y1="120" x2="610" y2="120" stroke={step.accent} strokeWidth="3" strokeDasharray="7 6" />

            <g transform="translate(40, 34)">
              <rect width="190" height="172" rx="16" fill="#111C16" stroke={idx === 0 ? '#6EE7B7' : '#2C4236'} strokeWidth="2" />
              <rect width="190" height="34" rx="16" fill="#182820" />
              <circle cx="24" cy="17" r="4" fill="#F97316" />
              <circle cx="38" cy="17" r="4" fill="#FDE68A" />
              <circle cx="52" cy="17" r="4" fill="#34D399" />
              <text x="122" y="21" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                WEB PORTAL
              </text>
              <rect x="20" y="54" width="150" height="36" rx="8" fill="#1B5E3C" />
              <text x="95" y="77" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
                Any Sector UI
              </text>
              <text x="95" y="132" textAnchor="middle" fill="#6EE7B7" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                &lt; 1.2s LOAD
              </text>
            </g>

            <g transform="translate(420, 120)">
              <circle r="74" fill="#0E1B14" stroke={step.accent} strokeWidth="2.5" />
              <circle r="56" stroke="#6EE7B7" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="10 7" />
              <circle r="38" fill="#1B5E3C" />
              <text x="0" y="-2" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                HTTPS
              </text>
              <text x="0" y="15" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                99.9% UP
              </text>
            </g>

            <g transform="translate(610, 34)">
              <rect width="190" height="172" rx="16" fill="#111C16" stroke={idx >= 2 ? '#34D399' : '#2C4236'} strokeWidth="2" />
              <rect width="190" height="34" rx="16" fill="#1B5E3C" />
              <text x="95" y="21" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                LEAD + BACKUP
              </text>
              <rect x="20" y="54" width="150" height="38" rx="8" fill="#0B140F" stroke="#34D399" />
              <text x="95" y="78" textAnchor="middle" fill="#6EE7B7" fontSize="11.5" fontWeight="700">
                WhatsApp + CRM ✓
              </text>
              <rect x="20" y="106" width="150" height="38" rx="8" fill="#0B140F" stroke="#FDE68A" />
              <text x="95" y="130" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontWeight="700">
                Nightly Backups ✓
              </text>
            </g>
          </svg>
        )}
      />
    </CinemaSubSiteShell>
  );
}
