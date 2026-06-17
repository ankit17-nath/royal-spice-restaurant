import { useState, useEffect, useRef } from 'react';
import { X, ZoomIn } from 'lucide-react';
import SectionHeading from './SectionHeading';

const images = [
  { src: '/images/gallery/Restaurant_interior.jpg',     alt: 'Restaurant dining room',   colSpan: 'md:col-span-2' },
  { src: '/images/gallery/bar-and-table-setup.jpg',     alt: 'Bar and table setup',      colSpan: '' },
  { src: '/images/gallery/Chef_preparing_food.jpg',     alt: 'Chef at work',             colSpan: '' },
  { src: '/images/gallery/Customers_dining.jpg',        alt: 'Guests dining',            colSpan: 'md:col-span-2' },
  { src: '/images/gallery/images.jpg',                  alt: 'Indian food spread',       colSpan: 'md:col-span-2' },
  { src: '/images/signature-dishes/Butter_Chicken.jpg', alt: 'Signature Butter Chicken', colSpan: '' },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll('.section-fade').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight' && lightbox) {
        const next = (lightboxIdx + 1) % images.length;
        setLightboxIdx(next);
        setLightbox(images[next].src);
      }
      if (e.key === 'ArrowLeft' && lightbox) {
        const prev = (lightboxIdx - 1 + images.length) % images.length;
        setLightboxIdx(prev);
        setLightbox(images[prev].src);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, lightboxIdx]);

  const openLightbox = (src: string, idx: number) => {
    setLightbox(src);
    setLightboxIdx(idx);
  };

  return (
    <section id="gallery" className="py-24 bg-brown-900" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-fade">
          <SectionHeading
            eyebrow="Gallery"
            title="A Feast for the Eyes"
            subtitle="Glimpses of the royal experience that awaits you at The Royal Spice."
            light
          />
        </div>

        {/* Grid: alternating wide/narrow → no empty cells */}
        <div
          className="section-fade grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
          style={{ gridAutoRows: '260px' }}
        >
          {images.map((img, idx) => (
            <div
              key={img.src}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group ${img.colSpan}`}
              onClick={() => openLightbox(img.src, idx)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />

              {/* Dark gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              {/* Hover content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-350">
                <div className="w-11 h-11 rounded-full border-2 border-white/70 flex items-center justify-center bg-white/10 backdrop-blur-sm mb-2 scale-75 group-hover:scale-100 transition-transform duration-400">
                  <ZoomIn size={18} className="text-white" />
                </div>
                <p className="text-white/80 text-xs tracking-widest uppercase font-medium">View</p>
              </div>

              {/* Gold corner accent on hover */}
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-gold-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-tl-sm" />
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-gold-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-br-sm" />
            </div>
          ))}
        </div>

        {/* Caption */}
        <p className="section-fade text-center text-white/30 text-xs tracking-widest uppercase mt-8 font-medium">
          Click any image to view · Use arrow keys to navigate
        </p>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
          style={{ animation: 'fadeInUp 0.25s ease forwards' }}
          onClick={() => setLightbox(null)}
        >
          {/* Close */}
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-5 right-5 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-all"
          >
            <X size={20} />
          </button>

          {/* Counter */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 text-white/40 text-xs tracking-widest">
            {lightboxIdx + 1} / {images.length}
          </div>

          {/* Nav prev */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              const prev = (lightboxIdx - 1 + images.length) % images.length;
              setLightboxIdx(prev);
              setLightbox(images[prev].src);
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-all text-xl font-light"
          >
            ‹
          </button>

          {/* Nav next */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              const next = (lightboxIdx + 1) % images.length;
              setLightboxIdx(next);
              setLightbox(images[next].src);
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-all text-xl font-light"
          >
            ›
          </button>

          <img
            src={lightbox}
            alt="Gallery full view"
            className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
