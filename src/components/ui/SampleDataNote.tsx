interface SampleDataNoteProps {
  text?: string;
  theme?: 'dark' | 'warm';
  className?: string;
}

export function SampleDataNote({
  text = 'Sample data · Illustrative operations view',
  theme = 'dark',
  className = '',
}: SampleDataNoteProps) {
  const colorClass = theme === 'warm' ? 'text-[#6B7280]' : 'text-[#94A3B8]';

  return (
    <p className={`text-xs font-medium tracking-normal ${colorClass} ${className}`}>
      {text}
    </p>
  );
}
