/**
 * Section header with ornamental divider + shimmer title.
 */
export default function SectionHeader({ eyebrow, title, subtitle, center = false, className = '' }) {
  return (
    <div className={`${center ? 'text-center items-center' : ''} flex flex-col gap-4 ${className}`}>
      {eyebrow && (
        <div className={`ornament-divider text-xs uppercase tracking-[0.3em] text-gold-500 ${center ? 'justify-center' : ''}`}>
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl text-cream leading-[1.1]">
        {title}
      </h2>
      {subtitle && (
        <p className="font-sans text-cream/50 text-base md:text-lg leading-relaxed max-w-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
