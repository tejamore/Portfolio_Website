import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { ScrollTrigger } from '../lib/gsap';
import { type SiteRoute } from '../components/ProposalHeader';
import {
  WorkflowDetailStrip,
  type DataProblemSolutionItem,
} from '../components/WorkflowDetailStrip';
import { Scene03Solution } from '../scenes/Scene03Solution';
import { Scene04Server } from '../scenes/Scene04Server';
import { SceneMfgFlow } from '../scenes/SceneMfgFlow';
import { ScenePropertySellerFlow } from '../scenes/ScenePropertySellerFlow';
import { Scene05PlotInventory } from '../scenes/Scene05PlotInventory';
import { Scene06SalesCollections } from '../scenes/Scene06SalesCollections';
import { Scene07Projects } from '../scenes/Scene07Projects';
import { Scene08AlertStory } from '../scenes/Scene08AlertStory';
import { Scene09Safety } from '../scenes/Scene09Safety';
import { Scene10Roadmap } from '../scenes/Scene10Roadmap';
import { Scene11NextStep } from '../scenes/Scene11NextStep';

interface ErpWrapperPageProps {
  showTechnical: boolean;
  onNavigate: (route: SiteRoute) => void;
}

type IndustryTrack = 'all' | 'manufacturing' | 'real-estate';

const ERP_WORKFLOW_ITEMS: DataProblemSolutionItem[] = [
  {
    number: '01',
    problem: 'Read-Only ERP Sync',
    workflow: 'Extracts tables on schedule without touching billing screens.',
    outcome: 'Zero disruption to existing ERP',
    accent: 'green',
  },
  {
    number: '02',
    problem: 'Property & Building Seller Flow',
    workflow: 'Enquiry → Flat Lock → Cost Sheet PDF → Slab Demand → Keys.',
    outcome: 'Zero double-booking · Auto demand',
    accent: 'amber',
  },
  {
    number: '03',
    problem: 'Manufacturing SO → Challan',
    workflow: 'Tracks Sales Order through Stock, Production, QC & Dispatch.',
    outcome: 'Live shop-floor to gate pass',
    accent: 'green',
  },
  {
    number: '04',
    problem: '100% Local Office Server',
    workflow: 'Sync, dashboards & WhatsApp alerts stay inside office LAN.',
    outcome: 'Private data · Nightly backups',
    accent: 'terracotta',
  },
];

export function ErpWrapperPage({ showTechnical, onNavigate }: ErpWrapperPageProps) {
  const [track, setTrack] = useState<IndustryTrack>('all');

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(id);
  }, [track]);

  const showMfg = track === 'all' || track === 'manufacturing';
  const showRealEstate = track === 'all' || track === 'real-estate';

  return (
    <div>
      {/* Sub-site orientation bar with industry focus filter */}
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
                SUB-SITE 01 · ERP WRAPPER
              </p>
              <p className="text-xs text-[#526058]">
                Manufacturing &amp; Real Estate · Read-only local intelligence
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter industry workflows"
            className="flex flex-wrap items-center gap-1.5"
          >
            {(
              [
                { id: 'all', label: 'All Tracks' },
                { id: 'real-estate', label: 'Property & Building Seller' },
                { id: 'manufacturing', label: 'Manufacturing' },
              ] as const
            ).map((option) => {
              const active = track === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTrack(option.id)}
                  className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#1B5E3C] ${
                    active
                      ? 'bg-[#18221D] text-white'
                      : 'border border-[#DFD7C8] bg-white text-[#3D4A43] hover:bg-[#EFEAE0]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Core ERP Wrapper Architecture */}
      <Scene03Solution showTechnical={showTechnical} presentationMode={false} />
      <Scene04Server showTechnical={showTechnical} presentationMode={false} />

      {/* Manufacturing Track: Sales Order -> Delivery Challan */}
      {showMfg && (
        <SceneMfgFlow showTechnical={showTechnical} presentationMode={false} />
      )}

      {/* Property & Building Seller Track: End-to-End Flow, Plots, Collections, Projects */}
      {showRealEstate && (
        <>
          <ScenePropertySellerFlow showTechnical={showTechnical} presentationMode={false} />
          <Scene05PlotInventory showTechnical={showTechnical} presentationMode={false} />
          <Scene06SalesCollections showTechnical={showTechnical} presentationMode={false} />
          <Scene07Projects showTechnical={showTechnical} presentationMode={false} />
        </>
      )}

      {/* Closed-loop Alerts, Security & 4-Week Delivery */}
      <Scene08AlertStory showTechnical={showTechnical} presentationMode={false} />
      <Scene09Safety showTechnical={showTechnical} presentationMode={false} />
      <Scene10Roadmap showTechnical={showTechnical} presentationMode={false} />

      {/* Detailed Data Problem -> Workflow -> Outcome Breakdown */}
      <WorkflowDetailStrip
        sectionLabel="ERP Wrapper Workflow Details"
        heading="How we solve ERP reporting & tracking gaps."
        items={ERP_WORKFLOW_ITEMS}
      />

      <div id="book-discovery">
        <Scene11NextStep
          showTechnical={showTechnical}
          presentationMode={false}
          defaultOffering={
            track === 'real-estate'
              ? 'ERP Wrapper · Real Estate'
              : 'ERP Wrapper · Manufacturing'
          }
        />
      </div>
    </div>
  );
}
