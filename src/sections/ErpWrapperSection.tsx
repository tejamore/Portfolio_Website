import { useState } from 'react';
import { Check } from 'lucide-react';
import wrapperData from '../data/erpWrapper.json';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ErpWrapperLayers } from '../components/illustrations/ErpWrapperLayers';

export function ErpWrapperSection() {
  const [activeLayerId, setActiveLayerId] = useState<string>(wrapperData.layers[0].id);

  const activeLayer =
    wrapperData.layers.find((layer) => layer.id === activeLayerId) ?? wrapperData.layers[0];

  return (
    <section
      id="erp-wrapper"
      className="border-b hairline-dark bg-[#0B0F14] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index={wrapperData.sectionIndex}
          eyebrow={wrapperData.eyebrow}
          headline={wrapperData.headline}
          intro={wrapperData.intro}
          accent="teal"
        />

        <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Scroll-animated 3-tier stack */}
          <div className="lg:col-span-6">
            <ErpWrapperLayers
              layers={wrapperData.layers}
              activeLayerId={activeLayerId}
              onSelectLayer={setActiveLayerId}
            />
          </div>

          {/* Right: Active layer architectural inspector */}
          <div className="lg:col-span-6 rounded-xl border hairline-dark bg-[#121821] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b hairline-dark pb-4">
              <span className="tabular-nums-mono text-xs font-semibold text-[#14B8A6]">
                {activeLayer.tier} · Architecture detail
              </span>
              <span className="text-xs text-[#94A3B8]">
                Click any tier to inspect
              </span>
            </div>

            <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F1F5F9]">
              {activeLayer.title}
            </h3>

            <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
              {activeLayer.summary}
            </p>

            <ul className="mt-7 space-y-3.5 border-t hairline-dark pt-6">
              {activeLayer.capabilities.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-[#E2E8F0]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t hairline-dark pt-6">
              <p className="text-xs font-medium text-[#94A3B8]">Practical result</p>
              <p className="mt-1.5 text-base font-medium text-[#F1F5F9]">
                {activeLayer.outcome}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
