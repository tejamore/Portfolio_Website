interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  headline: string;
  intro?: string;
  theme?: 'dark' | 'warm';
  accent?: 'amber' | 'teal' | 'neutral';
  align?: 'left' | 'center';
}

export function SectionHeader({
  index,
  eyebrow,
  headline,
  intro,
  theme = 'dark',
  accent = 'amber',
  align = 'left',
}: SectionHeaderProps) {
  const isWarm = theme === 'warm';

  const accentTextClass =
    accent === 'teal'
      ? isWarm
        ? 'text-[#0F766E]'
        : 'text-[#14B8A6]'
      : accent === 'amber'
        ? isWarm
          ? 'text-[#B45309]'
          : 'text-[#F59E0B]'
        : isWarm
          ? 'text-[#4B5563]'
          : 'text-[#94A3B8]';

  const headingClass = isWarm ? 'text-[#111827]' : 'text-[#F1F5F9]';
  const bodyClass = isWarm ? 'text-[#4B5563]' : 'text-[#94A3B8]';
  const alignClass = align === 'center' ? 'mx-auto text-center items-center' : 'items-start text-left';

  return (
    <div className={`flex flex-col max-w-3xl ${alignClass}`}>
      <div
        className={`flex items-center gap-2.5 text-sm font-medium ${accentTextClass}`}
      >
        <span className="tabular-nums-mono">{index}.</span>
        <span>{eyebrow}</span>
      </div>
      <h2
        className={`mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.12] ${headingClass}`}
      >
        {headline}
      </h2>
      {intro && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed max-w-2xl ${bodyClass}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
