import { useState } from 'react';
import { filmAudio } from '../lib/filmAudio';
import { type SiteRoute } from '../components/ProposalHeader';
import { CinemaSubSiteShell } from '../components/CinemaWorkflowShowcase';

interface ChatbotPageProps {
  showTechnical: boolean;
  onNavigate: (route: SiteRoute) => void;
}

const LIVE_QUERIES = [
  {
    id: 'flat',
    question: 'Flat A-402 due?',
    role: 'Director · Verified',
    reply: 'Flat A-402 · 5th Slab ₹8.2 L overdue 9 days. Demand PDF emailed.',
    latency: '1.1s',
  },
  {
    id: 'so',
    question: 'SO #408 status?',
    role: 'Plant Head · Verified',
    reply: 'SO #408 (180 pcs) · QC 96.6% cleared · DC #194 ready at Dispatch Bay.',
    latency: '1.2s',
  },
  {
    id: 'plots',
    question: 'Free plots Wing A?',
    role: 'Sales Lead · Verified',
    reply: '5 plots available: A-03 (1,850 sf), A-05 (2,100 sf), B-02, B-05, C-03.',
    latency: '0.9s',
  },
  {
    id: 'stock',
    question: 'Low stock alerts?',
    role: 'Stores · Verified',
    reply: '1 alert: CRCA 1.2mm Coil at 420 kg (below 500 kg reorder level).',
    latency: '1.0s',
  },
] as const;

export function ChatbotPage({ onNavigate }: ChatbotPageProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = LIVE_QUERIES[selectedIdx];

  return (
    <CinemaSubSiteShell
      indexCode="03 · OPERATIONS CHATBOT"
      title="Ask WhatsApp. Know in 1 second."
      tagline="Role-authenticated lookups directly from your synced ERP & Excel records."
      defaultOffering="Operations Chatbot"
      onNavigate={onNavigate}
    >
      <section className="border-b border-white/10 py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
            {/* Left 5 Cols: Tap Any Live Query */}
            <div className="flex flex-col justify-between gap-2.5 lg:col-span-5">
              <span className="tabular-nums-mono text-xs font-bold uppercase tracking-[0.2em] text-[#6EE7B7]">
                Tap a question to test
              </span>
              {LIVE_QUERIES.map((q, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      filmAudio.playClick();
                      setSelectedIdx(idx);
                    }}
                    className={`flex min-h-14 items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all ${
                      active
                        ? 'border-[#34D399] bg-[#13261C] text-white shadow-xl'
                        : 'border-white/10 bg-[#0D1511] text-[#B5C7BD] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <span className="font-display text-sm sm:text-base font-bold">
                      “{q.question}”
                    </span>
                    <span className="tabular-nums-mono text-xs font-bold text-[#6EE7B7]">
                      {q.latency}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right 7 Cols: Live Animated WhatsApp + Role Gate Stage */}
            <div className="lg:col-span-7 rounded-3xl border border-white/15 bg-[radial-gradient(circle_at_50%_20%,rgba(37,211,102,0.16),rgba(11,18,14,0.98)_74%)] p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="tabular-nums-mono text-xs font-bold text-[#34D399]">
                  {current.role}
                </span>
                <span className="tabular-nums-mono text-xs text-[#FDE68A]">
                  Zero Hallucination · {current.latency}
                </span>
              </div>

              <div
                key={current.id}
                className="animate-projector-reveal mt-5 space-y-4"
              >
                {/* Incoming WhatsApp Bubble */}
                <div className="flex justify-end">
                  <div className="rounded-2xl rounded-tr-sm bg-[#1B5E3C] px-4 py-3 text-sm font-bold text-white">
                    {current.question}
                  </div>
                </div>

                {/* Role Gate + ERP Lookup Strip */}
                <div className="flex items-center justify-center gap-3 py-1 tabular-nums-mono text-[11px] text-[#8CA698]">
                  <span className="text-[#FDE68A]">Phone Whitelist ✓</span>
                  <span>→</span>
                  <span className="text-[#6EE7B7]">Read-Only ERP Lookup ✓</span>
                </div>

                {/* Verified Bot Reply Bubble */}
                <div className="flex justify-start">
                  <div className="max-w-lg rounded-2xl rounded-tl-sm border border-[#34D399]/40 bg-[#0E1B14] px-4 py-3.5 text-sm font-medium text-white shadow-lg">
                    <p>{current.reply}</p>
                    <span className="mt-2 block tabular-nums-mono text-[10px] font-bold text-[#34D399]">
                      Synced live · Verified Record ✓
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </CinemaSubSiteShell>
  );
}
