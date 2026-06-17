import { useEffect, useRef } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Navigation, Building2 } from 'lucide-react';
import SectionHeading from './SectionHeading';

const PHONE = '+918777267921';
const PHONE_DISPLAY = '+91 87772 67921';
const EMAIL = 'info@theroyalspice.in';
const ADDRESS = '12, Rajmahal Road, Connaught Place, New Delhi – 110001';
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Connaught+Place+New+Delhi';

const hours = [
  { days: 'Monday – Thursday', time: '12:00 PM – 3:30 PM  ·  7:00 PM – 11:00 PM' },
  { days: 'Friday – Saturday',  time: '12:00 PM – 3:30 PM  ·  7:00 PM – 11:30 PM' },
  { days: 'Sunday',             time: '12:00 PM – 4:00 PM  ·  7:00 PM – 10:30 PM' },
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.section-fade').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="py-24 bg-cream-100" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-fade">
          <SectionHeading
            eyebrow="Contact Us"
            title="Find Us & Get in Touch"
            subtitle="We're always delighted to hear from you. Visit us, call us, or drop a message."
          />
        </div>

        <div className="section-fade grid lg:grid-cols-2 gap-12 items-start">
          {/* Info cards */}
          <div className="space-y-5">
            {/* Address */}
            <div className="bg-white rounded-xl p-6 border border-cream-300 flex gap-4 hover:border-gold-400/50 hover:shadow-md transition-all duration-300">
              <div className="w-11 h-11 flex-shrink-0 rounded-full bg-primary-500/10 flex items-center justify-center">
                <MapPin size={20} className="text-primary-500" />
              </div>
              <div>
                <h4 className="font-serif font-semibold text-brown-900 mb-1">Address</h4>
                <p className="text-brown-700/70 text-sm leading-relaxed">{ADDRESS}</p>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-primary-500 font-medium mt-2 hover:text-gold-500 transition-colors"
                >
                  <Navigation size={12} /> Get Directions
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-xl p-6 border border-cream-300 flex gap-4 hover:border-gold-400/50 hover:shadow-md transition-all duration-300">
              <div className="w-11 h-11 flex-shrink-0 rounded-full bg-primary-500/10 flex items-center justify-center">
                <Phone size={20} className="text-primary-500" />
              </div>
              <div className="flex-1">
                <h4 className="font-serif font-semibold text-brown-900 mb-1">Phone</h4>
                <p className="text-brown-700/70 text-sm">{PHONE_DISPLAY}</p>
                <div className="flex gap-3 mt-3">
                  <a
                    href={`tel:${PHONE}`}
                    className="flex-1 py-2 bg-primary-500 text-white text-xs font-semibold rounded-lg text-center hover:bg-primary-600 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Phone size={12} /> Call Now
                  </a>
                  <a
                    href={`https://wa.me/${PHONE.replace('+', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 bg-green-600 text-white text-xs font-semibold rounded-lg text-center hover:bg-green-700 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle size={12} /> WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white rounded-xl p-6 border border-cream-300 flex gap-4 hover:border-gold-400/50 hover:shadow-md transition-all duration-300">
              <div className="w-11 h-11 flex-shrink-0 rounded-full bg-primary-500/10 flex items-center justify-center">
                <Mail size={20} className="text-primary-500" />
              </div>
              <div>
                <h4 className="font-serif font-semibold text-brown-900 mb-1">Email</h4>
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-brown-700/70 text-sm hover:text-primary-500 transition-colors"
                >
                  {EMAIL}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-xl p-6 border border-cream-300 hover:border-gold-400/50 hover:shadow-md transition-all duration-300">
              <div className="flex gap-4">
                <div className="w-11 h-11 flex-shrink-0 rounded-full bg-primary-500/10 flex items-center justify-center">
                  <Clock size={20} className="text-primary-500" />
                </div>
                <div className="flex-1">
                  <h4 className="font-serif font-semibold text-brown-900 mb-3">Opening Hours</h4>
                  <div className="space-y-2">
                    {hours.map((h) => (
                      <div key={h.days} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 text-sm">
                        <span className="font-medium text-brown-900 text-xs">{h.days}</span>
                        <span className="text-brown-700/60 text-xs">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Premium Location Card — replaces broken Google Maps iframe */}
          <div className="section-fade">
            <div className="rounded-2xl overflow-hidden border border-cream-300 shadow-xl shadow-brown-900/10 h-full min-h-[420px] flex flex-col">
              {/* Map visual header */}
              <div className="relative flex-1 bg-gradient-to-br from-brown-900 via-brown-800 to-brown-900 flex flex-col items-center justify-center p-10 text-center">
                {/* Decorative grid pattern */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(212,175,55,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.4) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                  }}
                />

                {/* Pulsing location pin */}
                <div className="relative mb-6 z-10">
                  <div className="absolute inset-0 rounded-full bg-gold-400/20 animate-ping scale-150" />
                  <div className="relative w-16 h-16 rounded-full bg-gold-400/20 border-2 border-gold-400/60 flex items-center justify-center backdrop-blur-sm">
                    <MapPin size={28} className="text-gold-400" />
                  </div>
                </div>

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 mb-3">
                    <Building2 size={14} className="text-gold-400" />
                    <span className="text-gold-400 text-xs tracking-[0.25em] uppercase font-medium">
                      Our Location
                    </span>
                  </div>

                  <h3 className="font-serif text-white text-2xl font-bold mb-2">
                    The Royal Spice
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed max-w-xs mx-auto mb-2">
                    {ADDRESS}
                  </p>
                  <p className="text-white/40 text-xs">
                    Near Rajiv Chowk Metro Station · Heart of New Delhi
                  </p>
                </div>

                {/* Decorative corner accents */}
                <div className="absolute top-4 left-4 w-10 h-10 border-t-2 border-l-2 border-gold-400/40 rounded-tl" />
                <div className="absolute bottom-4 right-4 w-10 h-10 border-b-2 border-r-2 border-gold-400/40 rounded-br" />
              </div>

              {/* Action footer */}
              <div className="bg-white p-6 border-t border-cream-300">
                <p className="text-brown-700/60 text-xs text-center mb-4 leading-relaxed">
                  Conveniently located in the heart of Connaught Place, just a short walk from the metro.
                </p>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-brown-900 text-gold-400 font-semibold text-sm tracking-wider rounded-xl hover:bg-brown-800 transition-all duration-300 hover:shadow-lg hover:shadow-brown-900/20 group"
                >
                  <Navigation size={16} className="group-hover:translate-x-0.5 transition-transform" />
                  Get Directions on Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
