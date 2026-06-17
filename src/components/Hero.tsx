import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const badgeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const descRef  = useRef<HTMLParagraphElement>(null);
  const ctaRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const targets = [
      { el: badgeRef.current,   delay: 100 },
      { el: titleRef.current,   delay: 350 },
      { el: taglineRef.current, delay: 600 },
      { el: descRef.current,    delay: 800 },
      { el: ctaRef.current,     delay: 1000 },
    ];
    targets.forEach(({ el, delay }) => {
      if (!el) return;
      el.style.opacity = '0';
      el.style.transform = 'translateY(28px)';
      setTimeout(() => {
        el.style.transition = 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)';
        el.style.opacity    = '1';
        el.style.transform  = 'translateY(0)';
      }, delay);
    });
  }, []);

  const scrollToMenu = () =>
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToReservation = () =>
    document.querySelector('#reservation')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-[1.02]"
        style={{ backgroundImage: "url('/images/hero/restaurant.jpg')" }}
      />

      {/* Multi-layer overlay for depth and readability */}
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />

      {/* Gold top accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Eyebrow badge */}
        <div ref={badgeRef} className="inline-flex items-center gap-3 mb-7">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold-400" />
          <span className="text-gold-400 text-[11px] tracking-[0.4em] uppercase font-semibold px-3 py-1 border border-gold-400/40 rounded-full bg-gold-400/8 backdrop-blur-sm">
            Indian Fine Dining
          </span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold-400" />
        </div>

        <h1
          ref={titleRef}
          className="font-serif font-bold text-white leading-[1.05] mb-5"
          style={{
            fontSize: 'clamp(3rem, 8vw, 5.5rem)',
            textShadow: '0 4px 24px rgba(0,0,0,0.6), 0 1px 4px rgba(0,0,0,0.8)',
          }}
        >
          The Royal Spice
        </h1>

        {/* Gold ornament line */}
        <div className="flex items-center justify-center gap-3 mb-5">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-400/70" />
          <div className="w-1.5 h-1.5 rounded-full bg-gold-400" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-400/70" />
        </div>

        <p
          ref={taglineRef}
          className="font-serif italic text-gold-300 text-xl sm:text-2xl md:text-3xl mb-6 leading-snug"
          style={{ textShadow: '0 2px 12px rgba(0,0,0,0.6)' }}
        >
          Authentic Flavors, Memorable Experiences
        </p>

        <p
          ref={descRef}
          className="text-white/75 text-base sm:text-lg max-w-lg mx-auto leading-relaxed mb-10"
          style={{ textShadow: '0 1px 6px rgba(0,0,0,0.5)' }}
        >
          Step into a world of rich aromas and royal heritage. Every dish tells
          a story crafted from generations of culinary tradition.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={scrollToMenu}
            className="relative px-9 py-4 bg-gold-400 text-brown-900 font-semibold text-sm tracking-widest rounded-lg overflow-hidden group hover:shadow-2xl hover:shadow-gold-400/30 hover:-translate-y-0.5 transition-all duration-300"
          >
            <span className="absolute inset-0 bg-gold-300 translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-out" />
            <span className="relative">Explore Our Menu</span>
          </button>
          <button
            onClick={scrollToReservation}
            className="px-9 py-4 border border-white/50 text-white font-semibold text-sm tracking-widest rounded-lg hover:border-gold-400 hover:text-gold-400 hover:bg-white/5 transition-all duration-300 backdrop-blur-sm hover:-translate-y-0.5"
          >
            Book a Table
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-white/40 hover:text-gold-400 transition-colors duration-300 group"
        aria-label="Scroll down"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Scroll
        </span>
        <ChevronDown size={26} className="animate-bounce" />
      </button>
    </section>
  );
}
