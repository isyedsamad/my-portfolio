interface SectionHeaderProps {
  number: string;
  title: string;
  meta?: string;
}

export function SectionHeader({ number, title, meta }: SectionHeaderProps) {
  return (
    <div className="sticky top-[54px] z-30 border-t border-b border-line bg-canvas/95 backdrop-blur-sm">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 xl:pr-56 h-10 flex items-center justify-between">
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted">
          {number} / {title}
        </span>
        {meta && (
          <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted">
            {meta}
          </span>
        )}
      </div>
    </div>
  );
}
