import { useState, useEffect, useRef, FormEvent } from 'react';
import { Calendar, Clock, Users, Phone, User, ArrowRight } from 'lucide-react';
import SectionHeading from './SectionHeading';

const timeSlots = [
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM',
];

interface FormState {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
}

export default function Reservation() {
  const [form, setForm] = useState<FormState>({ name: '', phone: '', date: '', time: '', guests: '2' });
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.section-fade').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Hello, I would like to reserve a table at The Royal Spice.\n\nName: ${form.name}\nPhone: ${form.phone}\nDate: ${form.date}\nTime: ${form.time}\nGuests: ${form.guests}`
    );
    window.open(`https://wa.me/918777267921?text=${message}`, '_blank');
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="reservation" className="py-24 bg-brown-900 relative overflow-hidden" ref={sectionRef}>
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero/restaurant.jpg')" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-fade">
          <SectionHeading
            eyebrow="Reservations"
            title="Reserve Your Royal Table"
            subtitle="Book your table in seconds — we'll confirm via WhatsApp and ensure everything is perfect for your arrival."
            light
          />
        </div>

        <div className="section-fade max-w-2xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 sm:p-10"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              {/* Name */}
              <div className="relative">
                <label className="block text-white/60 text-xs font-medium mb-2 tracking-wider uppercase">
                  Full Name
                </label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full pl-9 pr-4 py-3 bg-white/10 border border-white/10 rounded-lg text-white placeholder-white/30 text-sm focus:outline-none focus:border-gold-400/70 focus:bg-white/15 transition-all"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-white/60 text-xs font-medium mb-2 tracking-wider uppercase">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full pl-9 pr-4 py-3 bg-white/10 border border-white/10 rounded-lg text-white placeholder-white/30 text-sm focus:outline-none focus:border-gold-400/70 focus:bg-white/15 transition-all"
                  />
                </div>
              </div>

              {/* Date */}
              <div>
                <label className="block text-white/60 text-xs font-medium mb-2 tracking-wider uppercase">
                  Date
                </label>
                <div className="relative">
                  <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    type="date"
                    required
                    min={today}
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full pl-9 pr-4 py-3 bg-white/10 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-gold-400/70 focus:bg-white/15 transition-all [color-scheme:dark]"
                  />
                </div>
              </div>

              {/* Time */}
              <div>
                <label className="block text-white/60 text-xs font-medium mb-2 tracking-wider uppercase">
                  Time
                </label>
                <div className="relative">
                  <Clock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                  <select
                    required
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full pl-9 pr-4 py-3 bg-white/10 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-gold-400/70 focus:bg-white/15 transition-all appearance-none"
                  >
                    <option value="" disabled className="bg-brown-900 text-white">Select time</option>
                    {timeSlots.map((t) => (
                      <option key={t} value={t} className="bg-brown-900 text-white">{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Guests — full width */}
              <div className="sm:col-span-2">
                <label className="block text-white/60 text-xs font-medium mb-2 tracking-wider uppercase">
                  Number of Guests
                </label>
                <div className="relative">
                  <Users size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                  <select
                    required
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full pl-9 pr-4 py-3 bg-white/10 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-gold-400/70 focus:bg-white/15 transition-all appearance-none"
                  >
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'].map((n) => (
                      <option key={n} value={n} className="bg-brown-900 text-white">
                        {n} {n === '1' ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                    <option value="10+" className="bg-brown-900 text-white">10+ Guests (Large Party)</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-6 py-4 bg-gold-400 text-brown-900 font-semibold text-sm tracking-wider rounded-lg hover:bg-gold-300 transition-all duration-300 flex items-center justify-center gap-2 hover:gap-3 hover:shadow-lg hover:shadow-gold-400/20"
            >
              Reserve via WhatsApp
              <ArrowRight size={17} />
            </button>

            <p className="text-white/35 text-xs text-center mt-4">
              This will open WhatsApp with a pre-filled booking message. We'll confirm your table within 30 minutes.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
