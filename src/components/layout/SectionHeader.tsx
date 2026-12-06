interface SectionHeaderProps {
  eyebrow: string;
  titleLine1: string;
  titleLine2?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  titleLine1,
  titleLine2,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeaderProps) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignment} ${className}`}>
      <div className="mb-4 flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-7 bg-precision/80" />
        <span className="tech-label text-precision">{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-editorial text-offwhite sm:text-4xl lg:text-5xl xl:text-[3.35rem] xl:leading-[1.05]">
        <span className="block">{titleLine1}</span>
        {titleLine2 && <span className="mt-1 block text-silver/85">{titleLine2}</span>}
      </h2>
      {subtitle && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
