interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'start' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'start',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={
        isCentered
          ? 'mx-auto max-w-3xl text-center'
          : 'max-w-3xl text-start'
      }
    >
      <div
        className={`inline-flex items-center gap-3 text-xs font-bold tracking-[0.16em] uppercase text-navy ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-8 bg-gold" aria-hidden="true" />
        <span>{eyebrow}</span>
        {isCentered && (
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
        )}
      </div>

      <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[2.65rem]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-ink/75 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
