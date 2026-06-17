import { useEffect, useRef } from 'react';
import SectionHeading from './SectionHeading';

const dishes = [
  {
    name: 'Chicken Tikka',
    price: '₹420',
    desc: 'Tender chicken marinated in yoghurt and aromatic spices, chargrilled to perfection in our clay oven.',
    image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: "Chef's Pick",
  },
  {
    name: 'Mutton Biryani',
    price: '₹580',
    desc: 'Slow-cooked basmati rice layered with succulent mutton, saffron and hand-ground royal spices.',
    image: '/images/signature-dishes/Mutton_Biryani.jpg',
    tag: 'Bestseller',
  },
  {
    name: 'Butter Chicken',
    price: '₹460',
    desc: 'Velvety tomato and cream gravy envelops juicy tandoor-roasted chicken in our signature makhani sauce.',
    image: '/images/signature-dishes/Butter_Chicken.jpg',
    tag: 'Bestseller',
  },
  {
    name: 'Paneer Tikka',
    price: '₹380',
    desc: 'Cottage cheese cubes infused with spiced marinade, skewered with peppers and grilled over live coals.',
    image: 'https://images.pexels.com/photos/9609844/pexels-photo-9609844.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'Vegetarian',
  },
  {
    name: 'Fish Fry',
    price: '₹520',
    desc: 'Fresh catch of the day coated with a blend of coastal spices and shallow-fried to a golden crisp.',
    image: 'https://images.pexels.com/photos/3843324/pexels-photo-3843324.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'Coastal Special',
  },
  {
    name: 'Gulab Jamun',
    price: '₹180',
    desc: "Soft milk-solid dumplings soaked in rose-cardamom sugar syrup — India's most beloved dessert.",
    image: '/images/signature-dishes/Gulab_Jamun.jpg',
    tag: 'Dessert',
  },
];

const tagColors: Record<string, string> = {
  "Chef's Pick":   'bg-amber-500/90 text-amber-950',
  'Bestseller':    'bg-primary-500/90 text-white',
  'Vegetarian':    'bg-green-600/90 text-white',
  'Coastal Special': 'bg-blue-600/90 text-white',
  'Dessert':       'bg-rose-500/90 text-white',
};

export default function SignatureDishes() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll('.section-fade').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="signature-dishes" className="py-24 bg-brown-900 overflow-hidden" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-fade">
          <SectionHeading
            eyebrow="Signature Dishes"
            title="Royal Culinary Treasures"
            subtitle="Handcrafted recipes passed through generations, now perfected for your table."
            light
          />
        </div>

        <div className="section-fade grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {dishes.map((dish, i) => (
            <div
              key={dish.name}
              className="group relative bg-brown-800 rounded-2xl overflow-hidden border border-white/6 hover:border-gold-400/35 transition-all duration-500 hover:-translate-y-1.5"
              style={{
                transitionDelay: `${i * 60}ms`,
                boxShadow: '0 4px 24px rgba(0,0,0,0.2)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 60px rgba(0,0,0,0.45), 0 0 0 1px rgba(212,175,55,0.2)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px rgba(0,0,0,0.2)';
              }}
            >
              {/* Image container */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                />
                {/* Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-brown-900/80 via-brown-900/10 to-transparent" />

                {/* Tag badge */}
                <span className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] font-semibold tracking-widest uppercase rounded-full ${tagColors[dish.tag] ?? 'bg-gold-400/90 text-brown-900'}`}>
                  {dish.tag}
                </span>

                {/* Price overlay on image */}
                <div className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-sm border border-gold-400/40 rounded-lg px-2.5 py-1">
                  <span className="text-gold-400 font-bold text-sm">{dish.price}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 pt-4">
                <h3 className="font-serif text-white font-semibold text-[17px] leading-tight mb-2 group-hover:text-gold-300 transition-colors duration-300">
                  {dish.name}
                </h3>
                <p className="text-white/50 text-[13px] leading-relaxed">{dish.desc}</p>

                {/* Bottom accent line */}
                <div className="mt-4 h-px bg-gradient-to-r from-gold-400/40 via-gold-400/10 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
