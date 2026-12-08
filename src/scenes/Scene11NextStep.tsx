import { type FormEvent, useEffect, useRef, useState } from 'react';
import { Calendar, Check } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { PROPOSAL_SCENES } from '../data/proposalScenes';
import { SceneFrame } from '../components/SceneFrame';

interface SceneProps {
  showTechnical: boolean;
  presentationMode: boolean;
  isActive?: boolean;
  defaultOffering?: string;
}

const OFFERINGS = [
  'ERP Wrapper · Manufacturing',
  'ERP Wrapper · Real Estate',
  'Excel & Apps Script Mail',
  'Operations Chatbot',
  'Web Dev & Cloud Hosting',
];

export function Scene11NextStep({
  showTechnical,
  presentationMode,
  isActive = true,
  defaultOffering,
}: SceneProps) {
  const bannerRef = useRef<SVGSVGElement>(null);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [selectedOffering, setSelectedOffering] = useState(
    defaultOffering && OFFERINGS.includes(defaultOffering)
      ? defaultOffering
      : OFFERINGS[0]
  );
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultOffering && OFFERINGS.includes(defaultOffering)) {
      setSelectedOffering(defaultOffering);
    }
  }, [defaultOffering]);

  useEffect(() => {
    const svg = bannerRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const packet = svg.querySelector('[data-final-packet]');
      const line = svg.querySelector('[data-final-line]');

      const buildTimeline = (scrubConfig?: gsap.plugins.ScrollTriggerStaticVars) => {
        const tl = gsap.timeline(
          scrubConfig ? { scrollTrigger: scrubConfig } : undefined
        );

        tl.fromTo(
          line,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 1, ease: 'none' },
          0
        ).fromTo(
          packet,
          { x: 0 },
          { x: 476, duration: 1, ease: 'none' },
          0
        );

        return tl;
      };

      if (presentationMode) {
        if (isActive) buildTimeline();
      } else {
        buildTimeline({
          trigger: svg,
          start: 'top 85%',
          end: 'center 52%',
          scrub: 0.7,
        });
      }
    }, bannerRef);

    return () => ctx.revert();
  }, [isActive, presentationMode]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setError('Enter your name and phone or email to confirm.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <SceneFrame
      scene={PROPOSAL_SCENES[12]}
      headline="Book a 1-hour discovery."
      showTechnical={showTechnical}
      presentationMode={presentationMode}
    >
      <div className="rounded-2xl border border-[#DFD7C8] bg-white p-4 sm:p-6">
        <svg
          ref={bannerRef}
          viewBox="0 0 560 60"
          fill="none"
          aria-hidden="true"
          className="mb-5 h-auto w-full rounded-xl border border-[#EFEAE0] bg-[#FAF8F3]"
        >
          <line x1="42" y1="26" x2="518" y2="26" stroke="#DFD7C8" strokeWidth="2.5" />
          <line
            data-final-line
            x1="42"
            y1="26"
            x2="518"
            y2="26"
            stroke="#1B5E3C"
            strokeWidth="2.5"
          />
          {[
            { x: 42, label: 'ERP / Excel' },
            { x: 138, label: 'Sync' },
            { x: 234, label: 'Server' },
            { x: 330, label: 'Views' },
            { x: 426, label: 'Mail & Bot' },
            { x: 518, label: 'Action' },
          ].map((node, idx) => (
            <g key={node.label}>
              <circle
                cx={node.x}
                cy="26"
                r={idx === 5 ? 6 : 4.2}
                fill={idx === 5 ? '#1B5E3C' : '#FFFFFF'}
                stroke="#1B5E3C"
                strokeWidth="1.8"
              />
              <text
                x={node.x}
                y="49"
                textAnchor="middle"
                fill={idx === 5 ? '#14492E' : '#526058'}
                fontSize="9.5"
                fontWeight={idx === 5 ? '700' : '500'}
                fontFamily="IBM Plex Mono, monospace"
              >
                {node.label}
              </text>
            </g>
          ))}

          <g data-final-packet className="packet-glow">
            <circle cx="42" cy="26" r="10" fill="#C25934" fillOpacity="0.24" />
            <circle cx="42" cy="26" r="5" fill="#C25934" stroke="#FFFFFF" strokeWidth="1.6" />
          </g>
        </svg>

        {submitted ? (
          <div className="rounded-xl border border-[#1B5E3C]/30 bg-[#E8F1EC]/65 p-5">
            <div className="flex items-center gap-2 text-[#14492E]">
              <Check className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-display text-base font-bold">Request captured</h3>
            </div>
            <p className="mt-2 text-sm text-[#2E3B34]">
              {name} · {selectedOffering} · <span className="tabular-nums-mono">{contact}</span>
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-4 inline-flex min-h-9 items-center rounded-lg border border-[#1B5E3C] px-3.5 py-1.5 text-xs font-semibold text-[#14492E] hover:bg-white"
            >
              Edit
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Interactive 4-Offering Selector */}
            <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Select solution">
              {OFFERINGS.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="radio"
                  aria-checked={selectedOffering === item}
                  onClick={() => setSelectedOffering(item)}
                  className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#1B5E3C] ${
                    selectedOffering === item
                      ? 'bg-[#18221D] text-white'
                      : 'bg-[#F8F5EE] text-[#3D4A43] hover:bg-[#EFEAE0]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <input
                aria-label="Your name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="min-h-11 w-full rounded-lg border border-[#DFD7C8] bg-[#FAF8F3] px-3.5 py-2 text-sm text-[#18221D] placeholder:text-[#8C968F] focus:border-[#1B5E3C] focus:bg-white focus:outline-none"
              />
              <input
                aria-label="Phone or email"
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Phone or work email"
                className="min-h-11 w-full rounded-lg border border-[#DFD7C8] bg-[#FAF8F3] px-3.5 py-2 text-sm text-[#18221D] placeholder:text-[#8C968F] focus:border-[#1B5E3C] focus:bg-white focus:outline-none"
              />
            </div>

            <input
              aria-label="First workflow or report to automate"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="First report, challan, or workflow to automate (optional)"
              className="min-h-11 w-full rounded-lg border border-[#DFD7C8] bg-[#FAF8F3] px-3.5 py-2 text-sm text-[#18221D] placeholder:text-[#8C968F] focus:border-[#1B5E3C] focus:bg-white focus:outline-none"
            />

            {error && (
              <p role="alert" className="text-xs font-medium text-[#C25934]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#1B5E3C] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#14492E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E3C]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Book 1-Hour Discovery</span>
            </button>
          </form>
        )}
      </div>
    </SceneFrame>
  );
}
