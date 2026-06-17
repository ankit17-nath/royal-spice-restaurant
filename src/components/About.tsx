import { useEffect, useRef } from 'react';
import { Leaf, ChefHat, Users, Award } from 'lucide-react';
import SectionHeading from './SectionHeading';

const features = [
  {
    icon: ChefHat,
    title: 'Master Chefs',
    desc: 'Our culinary team brings decades of experience from across India, crafting every dish with precision and passion.',
  },
  {
    icon: Leaf,
    title: 'Fresh Ingredients',
    desc: 'We source the finest spices and produce daily to ensure every plate bursts with authentic, vibrant flavors.',
  },
  {
    icon: Users,
    title: 'Family Atmosphere',
    desc: 'From intimate dinners to joyful celebrations, our warm ambience welcomes families and friends alike.',
  },
  {
    icon: Award,
    title: 'Award-Winning Cuisine',
    desc: 'Recognized for excellence in authentic Indian cuisine and outstanding hospitality since 2005.',
  },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );
    const els = sectionRef.current?.querySelectorAll('.section-fade') ?? [];
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-24 bg-cream-200" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div className="section-fade relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-brown-900/20 aspect-[4/5]">
              <img
                src="/images/gallery/Restaurant_interior.jpg"
                alt="The Royal Spice dining room"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brown-900/40 to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-4 sm:right-6 bg-brown-900 text-white rounded-2xl px-6 py-5 shadow-xl shadow-brown-900/30 text-center">
              <p className="font-serif text-4xl font-bold text-gold-400 leading-none">20+</p>
              <p className="text-xs text-white/70 mt-1 tracking-widest uppercase">Years of Excellence</p>
            </div>

            {/* Decorative corner accent */}
            <div className="absolute -top-4 -left-4 w-20 h-20 border-t-2 border-l-2 border-gold-400 rounded-tl-xl pointer-events-none" />
            <div className="absolute -bottom-12 right-2 sm:-right-4 w-20 h-20 border-b-2 border-r-2 border-gold-400 rounded-br-xl pointer-events-none" />
          </div>

          {/* Content side */}
          <div className="section-fade">
            <SectionHeading
              eyebrow="Our Story"
              title="A Legacy of Royal Flavors"
              subtitle=""
            />
            <p className="text-brown-700/80 text-base leading-relaxed mb-5">
              Founded in 2005 by Chef Arjun Mehta, The Royal Spice was born from a dream to
              bring the grandeur of royal Indian kitchens to every table. Inspired by the
              culinary traditions of Rajasthan, Mughal cuisine, and coastal India, our menu
              is a tapestry of bold spices and refined techniques.
            </p>
            <p className="text-brown-700/80 text-base leading-relaxed mb-10">
              Every recipe is a tribute to generations of Indian cooks who understood that
              food is not just nourishment — it is ceremony, culture, and love served on a plate.
            </p>

            {/* Feature grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {features.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="flex gap-4 p-4 rounded-xl bg-white/60 border border-cream-300 hover:border-gold-400/60 transition-colors group"
                >
                  <div className="w-10 h-10 flex-shrink-0 rounded-full bg-primary-500/10 flex items-center justify-center group-hover:bg-gold-400/20 transition-colors">
                    <Icon size={18} className="text-primary-500 group-hover:text-gold-500 transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-brown-900 mb-1">{title}</h4>
                    <p className="text-brown-700/70 text-xs leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
