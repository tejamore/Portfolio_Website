interface ProblemGlyphProps {
  type: string;
}

export function ProblemGlyph({ type }: ProblemGlyphProps) {
  switch (type) {
    case 'lag':
      return (
        <svg viewBox="0 0 180 64" fill="none" className="h-14 w-full max-w-[180px]" aria-hidden="true">
          <rect x="2" y="10" width="38" height="44" rx="4" stroke="#334155" strokeWidth="1.25" />
          <line x1="10" y1="22" x2="32" y2="22" stroke="#64748B" strokeWidth="1.5" />
          <line x1="10" y1="31" x2="26" y2="31" stroke="#64748B" strokeWidth="1.5" />
          <line x1="10" y1="40" x2="30" y2="40" stroke="#64748B" strokeWidth="1.5" />
          <path d="M46 32 H122" stroke="#475569" strokeWidth="1.25" strokeDasharray="4 4" />
          <circle cx="84" cy="32" r="11" fill="#121821" stroke="#F59E0B" strokeWidth="1.4" />
          <path d="M84 26 V32 L88 35" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="130" y="10" width="48" height="44" rx="4" stroke="#F59E0B" strokeOpacity="0.65" strokeWidth="1.25" />
          <line x1="139" y1="24" x2="168" y2="24" stroke="#F59E0B" strokeWidth="1.5" />
          <line x1="139" y1="34" x2="160" y2="34" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="139" y1="43" x2="154" y2="43" stroke="#94A3B8" strokeWidth="1.5" />
        </svg>
      );
    case 'stock':
      return (
        <svg viewBox="0 0 180 64" fill="none" className="h-14 w-full max-w-[180px]" aria-hidden="true">
          <rect x="6" y="14" width="22" height="38" rx="2" fill="#1E293B" stroke="#475569" strokeWidth="1.25" />
          <rect x="34" y="24" width="22" height="28" rx="2" fill="#1E293B" stroke="#475569" strokeWidth="1.25" />
          <rect x="62" y="34" width="22" height="18" rx="2" fill="#1E293B" stroke="#475569" strokeWidth="1.25" />
          <rect x="90" y="45" width="22" height="7" rx="1.5" fill="#F59E0B" fillOpacity="0.28" stroke="#F59E0B" strokeWidth="1.4" />
          <line x1="2" y1="38" x2="122" y2="38" stroke="#F87171" strokeWidth="1.25" strokeDasharray="3 3" />
          <path d="M142 18 L166 50 H118 L142 18 Z" fill="#19222E" stroke="#F59E0B" strokeWidth="1.4" strokeLinejoin="round" />
          <line x1="142" y1="30" x2="142" y2="39" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="142" cy="44" r="1.2" fill="#F59E0B" />
        </svg>
      );
    case 'payments':
      return (
        <svg viewBox="0 0 180 64" fill="none" className="h-14 w-full max-w-[180px]" aria-hidden="true">
          <line x1="12" y1="32" x2="168" y2="32" stroke="#334155" strokeWidth="1.5" />
          <circle cx="28" cy="32" r="6" fill="#14B8A6" fillOpacity="0.25" stroke="#14B8A6" strokeWidth="1.5" />
          <circle cx="72" cy="32" r="6" fill="#14B8A6" fillOpacity="0.25" stroke="#14B8A6" strokeWidth="1.5" />
          <circle cx="116" cy="32" r="7" fill="#F87171" fillOpacity="0.2" stroke="#F87171" strokeWidth="1.6" />
          <path d="M113 29 L119 35 M119 29 L113 35" stroke="#F87171" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="156" cy="32" r="6" fill="#121821" stroke="#475569" strokeWidth="1.4" strokeDasharray="2 2" />
          <rect x="92" y="8" width="48" height="14" rx="2" fill="#19222E" stroke="#F87171" strokeOpacity="0.5" strokeWidth="1" />
          <line x1="100" y1="15" x2="132" y2="15" stroke="#F87171" strokeWidth="1.4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 180 64" fill="none" className="h-14 w-full max-w-[180px]" aria-hidden="true">
          <rect x="6" y="8" width="66" height="20" rx="4" fill="#19222E" stroke="#475569" strokeWidth="1.25" />
          <line x1="14" y1="18" x2="54" y2="18" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="58" y="24" width="68" height="20" rx="4" fill="#121821" stroke="#F59E0B" strokeOpacity="0.65" strokeWidth="1.25" />
          <line x1="68" y1="34" x2="112" y2="34" stroke="#F59E0B" strokeWidth="1.5" />
          <rect x="108" y="40" width="66" height="18" rx="4" fill="#19222E" stroke="#475569" strokeWidth="1.25" />
          <line x1="118" y1="49" x2="156" y2="49" stroke="#94A3B8" strokeWidth="1.5" />
        </svg>
      );
  }
}
