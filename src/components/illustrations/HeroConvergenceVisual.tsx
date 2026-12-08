import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/gsap';
import heroData from '../../data/heroDashboard.json';
import { SampleDataNote } from '../ui/SampleDataNote';

type VisualMode = 'unified' | 'scattered';

export function HeroConvergenceVisual() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<VisualMode>('unified');
  const hasUserToggledRef = useRef(false);

  const runTransition = (targetMode: VisualMode, immediate = false) => {
    const root = stageRef.current;
    if (!root) return;

    const fragments = root.querySelectorAll<HTMLElement>('[data-chaos-card]');
    const dashboard = root.querySelector<HTMLElement>('[data-unified-board]');
    const connectorSvg = root.querySelector<SVGSVGElement>('[data-convergence-lines]');
    const duration = immediate || prefersReducedMotion() ? 0 : 0.75;

    const scatterPositions = [
      { x: -34, y: -26, rotate: -5.5 },
      { x: 36, y: -18, rotate: 4.5 },
      { x: -28, y: 30, rotate: -3.8 },
      { x: 32, y: 24, rotate: 5.2 },
    ];

    if (targetMode === 'scattered') {
      gsap.to(dashboard, {
        opacity: 0.14,
        scale: 0.94,
        duration,
        ease: 'power3.out',
      });
      if (connectorSvg) {
        gsap.to(connectorSvg, { opacity: 0.75, duration, ease: 'power2.out' });
      }
      fragments.forEach((el, index) => {
        const pos = scatterPositions[index % scatterPositions.length];
        gsap.to(el, {
          opacity: 1,
          x: pos.x,
          y: pos.y,
          scale: 1,
          rotate: pos.rotate,
          duration,
          delay: immediate ? 0 : index * 0.04,
          ease: 'power3.out',
        });
      });
    } else {
      fragments.forEach((el, index) => {
        gsap.to(el, {
          opacity: 0,
          x: 0,
          y: 0,
          scale: 0.78,
          rotate: 0,
          duration: duration * 0.8,
          delay: immediate ? 0 : index * 0.03,
          ease: 'power3.inOut',
        });
      });
      if (connectorSvg) {
        gsap.to(connectorSvg, { opacity: 0, duration: duration * 0.6, ease: 'power2.out' });
      }
      gsap.to(dashboard, {
        opacity: 1,
        scale: 1,
        duration,
        delay: immediate ? 0 : 0.12,
        ease: 'power3.out',
      });
    }
  };

  useEffect(() => {
    const root = stageRef.current;
    if (!root) return;

    if (prefersReducedMotion()) {
      runTransition('unified', true);
      return;
    }

    const ctx = gsap.context(() => {
      // Initial entrance: briefly reveal scattered Excel/WhatsApp/slip chaos, then converge cleanly
      runTransition('scattered', true);

      const autoConverge = gsap.delayedCall(1.15, () => {
        if (!hasUserToggledRef.current) {
          setMode('unified');
          runTransition('unified', false);
        }
      });

      // Scroll-driven reinforcement: scrolling slightly down locks everything into crisp unified state
      gsap.to(root, {
        scrollTrigger: {
          trigger: root,
          start: 'top 35%',
          end: 'bottom 25%',
          onEnter: () => {
            if (!hasUserToggledRef.current) {
              setMode('unified');
              runTransition('unified', false);
            }
          },
          onLeaveBack: () => {
            if (!hasUserToggledRef.current) {
              setMode('scattered');
              runTransition('scattered', false);
            }
          },
        },
      });

      return () => {
        autoConverge.kill();
      };
    }, stageRef);

    return () => ctx.revert();
  }, []);

  const handleModeSelect = (nextMode: VisualMode) => {
    hasUserToggledRef.current = true;
    setMode(nextMode);
    runTransition(nextMode, false);
  };

  const severityLabelColor = (severity: string) => {
    if (severity === 'critical') return 'text-[#F87171]';
    if (severity === 'warning') return 'text-[#F59E0B]';
    return 'text-[#34D399]';
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Interactive before/after toggle bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Hero operations view toggle"
          className="inline-flex items-center gap-1 rounded-lg border hairline-dark bg-[#121821] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'scattered'}
            onClick={() => handleModeSelect('scattered')}
            className={`min-h-9 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#F59E0B] ${
              mode === 'scattered'
                ? 'bg-[#19222E] text-[#F1F5F9]'
                : 'text-[#94A3B8] hover:text-[#F1F5F9]'
            }`}
          >
            Before: Scattered Inputs
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'unified'}
            onClick={() => handleModeSelect('unified')}
            className={`min-h-9 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#F59E0B] ${
              mode === 'unified'
                ? 'bg-[#F59E0B] text-[#0B0F14] font-semibold'
                : 'text-[#94A3B8] hover:text-[#F1F5F9]'
            }`}
          >
            After: Nhurdel Dashboard
          </button>
        </div>

        <SampleDataNote text={heroData.sampleLabel} />
      </div>

      {/* Main animated stage */}
      <div
        ref={stageRef}
        className="relative min-h-[430px] sm:min-h-[460px] overflow-hidden rounded-xl border hairline-dark bg-[#10161F] p-4 sm:p-6"
      >
        {/* Custom SVG convergence vector lines (visible during scattered phase) */}
        <svg
          data-convergence-lines
          viewBox="0 0 640 420"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
        >
          <path
            d="M120 88 C 220 120, 260 170, 320 210"
            stroke="#F59E0B"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <path
            d="M520 96 C 420 130, 380 175, 320 210"
            stroke="#14B8A6"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <path
            d="M135 335 C 225 300, 265 250, 320 210"
            stroke="#F59E0B"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <path
            d="M510 330 C 420 295, 380 250, 320 210"
            stroke="#14B8A6"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <circle cx="320" cy="210" r="28" stroke="#F59E0B" strokeOpacity="0.3" strokeWidth="1.5" />
        </svg>

        {/* Unified Nhurdel Operations Dashboard */}
        <div
          data-unified-board
          className="relative z-10 flex h-full flex-col justify-between gap-5 will-change-transform"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b hairline-dark pb-4">
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-[#F1F5F9]">
                {heroData.unified.title}
              </h3>
              <p className="mt-0.5 text-xs text-[#94A3B8]">{heroData.unified.subtitle}</p>
            </div>
            <span className="tabular-nums-mono text-xs text-[#94A3B8]">Synced 08:30 AM</span>
          </div>

          {/* 3-column KPI strip */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {heroData.unified.kpis.map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-lg border hairline-dark bg-[#151D28] px-4 py-3.5"
              >
                <p className="text-xs text-[#94A3B8]">{kpi.label}</p>
                <p
                  className={`mt-1.5 tabular-nums-mono text-2xl font-semibold ${
                    kpi.state === 'warning'
                      ? 'text-[#F59E0B]'
                      : kpi.state === 'critical'
                        ? 'text-[#F87171]'
                        : 'text-[#F1F5F9]'
                  }`}
                >
                  {kpi.value}
                </p>
                <p className="mt-1 text-xs text-[#94A3B8]">{kpi.detail}</p>
              </div>
            ))}
          </div>

          {/* Clean action queue table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b hairline-dark text-xs font-medium text-[#94A3B8]">
                  <th className="py-2 pr-3 font-medium">Action Item</th>
                  <th className="py-2 px-3 font-medium hidden sm:table-cell">Department</th>
                  <th className="py-2 pl-3 text-right font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm">
                {heroData.unified.actionQueue.map((row) => (
                  <tr key={row.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 pr-3">
                      <div className="font-medium text-[#F1F5F9]">{row.item}</div>
                      <div className="text-xs text-[#94A3B8] mt-0.5">
                        {row.area} · {row.owner}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-[#94A3B8] hidden sm:table-cell whitespace-nowrap">
                      {row.area}
                    </td>
                    <td
                      className={`py-3 pl-3 text-right font-medium whitespace-nowrap ${severityLabelColor(
                        row.severity
                      )}`}
                    >
                      {row.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Scattered Chaos Fragments Overlay (animate transform + opacity only) */}
        <div
          aria-hidden={mode === 'unified'}
          className="pointer-events-none absolute inset-0 z-20 grid grid-cols-1 gap-3 p-5 sm:grid-cols-2 sm:gap-4 sm:p-7 content-center"
        >
          {/* Fragment 1: Broken Spreadsheet */}
          <div
            data-chaos-card
            className="rounded-lg border border-white/15 bg-[#161F2C] p-3.5 shadow-xl will-change-transform"
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2 text-[11px] text-[#94A3B8]">
              <span className="font-medium text-[#E2E8F0] truncate">
                {heroData.fragments[0].source}
              </span>
              <span className="shrink-0">{heroData.fragments[0].timestamp}</span>
            </div>
            <div className="mt-2.5 space-y-1.5 tabular-nums-mono text-[11px]">
              {heroData.fragments[0].rows?.map((r) => (
                <div
                  key={r.colA}
                  className="grid grid-cols-3 gap-2 border-b border-white/5 pb-1 text-[#CBD5E1]"
                >
                  <span className="truncate">{r.colA}</span>
                  <span className={r.colB === '#REF!' ? 'text-[#F87171]' : 'text-[#F59E0B]'}>
                    {r.colB}
                  </span>
                  <span className="text-right text-[#94A3B8] truncate">{r.flag}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Fragment 2: Floor WhatsApp Message */}
          <div
            data-chaos-card
            className="rounded-lg border border-emerald-500/25 bg-[#12221D] p-3.5 shadow-xl will-change-transform"
          >
            <div className="flex items-center justify-between text-[11px] text-[#86EFAC]">
              <span className="font-medium">{heroData.fragments[1].source}</span>
              <span className="tabular-nums-mono text-[#94A3B8]">
                {heroData.fragments[1].timestamp}
              </span>
            </div>
            <p className="mt-1 text-[11px] font-medium text-[#CBD5E1]">
              {heroData.fragments[1].sender}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#E2E8F0]">
              “{heroData.fragments[1].message}”
            </p>
          </div>

          {/* Fragment 3: Paper Gate Dispatch Slip */}
          <div
            data-chaos-card
            className="rounded-lg border border-amber-200/25 bg-[#242019] p-3.5 shadow-xl will-change-transform"
          >
            <div className="flex items-center justify-between border-b border-amber-200/15 pb-1.5 text-[11px] text-[#FDE68A]">
              <span className="font-medium">{heroData.fragments[2].source}</span>
              <span>{heroData.fragments[2].timestamp}</span>
            </div>
            <ul className="mt-2 space-y-1 tabular-nums-mono text-[11px] text-[#E7E0D2]">
              {heroData.fragments[2].lines?.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          {/* Fragment 4: Accounts WhatsApp Follow-up */}
          <div
            data-chaos-card
            className="rounded-lg border border-teal-400/25 bg-[#102026] p-3.5 shadow-xl will-change-transform"
          >
            <div className="flex items-center justify-between text-[11px] text-[#5EEAD4]">
              <span className="font-medium">{heroData.fragments[3].source}</span>
              <span className="tabular-nums-mono text-[#94A3B8]">
                {heroData.fragments[3].timestamp}
              </span>
            </div>
            <p className="mt-1 text-[11px] font-medium text-[#CBD5E1]">
              {heroData.fragments[3].sender}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#E2E8F0]">
              “{heroData.fragments[3].message}”
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
