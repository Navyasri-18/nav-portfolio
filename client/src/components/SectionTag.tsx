interface SectionTagProps {
  index?: string;
  label: string;
}

export default function SectionTag({ index, label }: SectionTagProps) {
  return (
    <div className="flex items-center gap-4 sm:gap-6 mb-4">
      {index && <span className="font-mono text-sm text-[var(--color-accent)]">{index}</span>}
      <span className="font-mono text-xs tracking-[0.25em] uppercase text-[var(--color-muted)]">
        {label}
      </span>
    </div>
  );
}
