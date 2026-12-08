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
    problem: 'Replacing legacy ERP disrupts daily billing & accounts',
    workflow:
      'A read-only connector extracts ERP tables on a fixed cadence into a separate reporting database while staff keep using existing screens.',
    outcome: 'Zero disruption to billing, Tally, or ERP user habits',
    accent: 'green',
  },
  {
    number: '02',
    problem: 'Manufacturing orders stall between floor & dispatch',
    workflow:
      'Every Sales Order is tracked continuously through Raw Material, Production, Quality Check, Dispatch Bay, and Delivery Challan issuance.',
    outcome: 'Live bottleneck visibility from order entry to gate pass',
    accent: 'amber',
  },
  {
    number: '03',
    problem: 'Plot status, collections & redevelopment sheets drift out of sync',
    workflow:
      'ERP vouchers and site registers unify into one visual plot map, payment milestone timeline, consent tracker, and transit-rent calendar.',
    outcome: 'Single source of truth for directors, sales, and accounts',
    accent: 'green',
  },
  {
    number: '04',
    problem: 'Sensitive company ledgers cannot leave office premises',
    workflow:
      'The sync engine, reporting database, dashboards, and alert rules run on an in-house office server with VPN access and nightly backups.',
    outcome: '100% local data ownership with monthly restore drills',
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
                { id: 'manufacturing', label: 'Manufacturing (SO → Challan)' },
                { id: 'real-estate', label: 'Real Estate' },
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

      {/* Real Estate Track: Plots, Collections, Projects */}
      {showRealEstate && (
        <>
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
