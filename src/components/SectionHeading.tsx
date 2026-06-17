interface Props {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}

export default function SectionHeading({ eyebrow, title, subtitle, light = false }: Props) {
  return (
    <div className="text-center mb-14">
      {/* Eyebrow */}
      <div className="inline-flex items-center gap-3 mb-4">
        <div className={`h-px w-10 ${light ? 'bg-gradient-to-r from-transparent to-gold-400' : 'bg-gradient-to-r from-transparent to-primary-400'}`} />
        <span className={`text-[10px] tracking-[0.35em] uppercase font-semibold ${light ? 'text-gold-400' : 'text-primary-500'}`}>
          {eyebrow}
        </span>
        <div className={`h-px w-10 ${light ? 'bg-gradient-to-l from-transparent to-gold-400' : 'bg-gradient-to-l from-transparent to-primary-400'}`} />
      </div>

      {/* Title */}
      <h2
        className={`font-serif font-bold mb-4 leading-tight ${
          light ? 'text-white' : 'text-brown-900'
        }`}
        style={{ fontSize: 'clamp(1.9rem, 4vw, 3rem)' }}
      >
        {title}
      </h2>

      {/* Ornament */}
      <div className="flex items-center justify-center gap-2 mb-4">
        <div className={`h-px w-12 ${light ? 'bg-gold-400/40' : 'bg-gold-400/50'}`} />
        <div className={`w-1.5 h-1.5 rounded-full rotate-45 ${light ? 'bg-gold-400' : 'bg-gold-500'}`} />
        <div className={`h-px w-12 ${light ? 'bg-gold-400/40' : 'bg-gold-400/50'}`} />
      </div>

      {/* Subtitle */}
      {subtitle && (
        <p className={`max-w-xl mx-auto text-[15px] leading-relaxed ${light ? 'text-white/60' : 'text-brown-700/65'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
