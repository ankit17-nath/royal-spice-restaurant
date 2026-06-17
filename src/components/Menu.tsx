import { useState, useEffect, useRef } from 'react';
import SectionHeading from './SectionHeading';

type MenuItem = { name: string; desc: string; price: string; veg?: boolean };
type Category = { id: string; label: string; icon: string; items: MenuItem[] };

const categories: Category[] = [
  {
    id: 'starters', label: 'Starters', icon: '🌿',
    items: [
      { name: 'Aloo Tikki',          desc: 'Crispy spiced potato patties with mint chutney',                  price: '₹220', veg: true  },
      { name: 'Chicken Seekh Kebab', desc: 'Minced chicken with herbs, grilled on skewers',                   price: '₹380'             },
      { name: 'Dahi Puri',           desc: 'Crispy puris filled with yoghurt and tamarind chutney',           price: '₹200', veg: true  },
      { name: 'Mutton Shammi Kebab', desc: 'Delicate lentil and minced mutton patties, pan-fried',            price: '₹420'             },
      { name: 'Paneer Tikka',        desc: 'Cottage cheese marinated in tandoori spices',                     price: '₹360', veg: true  },
      { name: 'Fish Amritsari',      desc: 'Crispy battered fish with ajwain and chilli',                     price: '₹440'             },
    ],
  },
  {
    id: 'tandoori', label: 'Tandoori', icon: '🔥',
    items: [
      { name: 'Chicken Tikka',         desc: 'Juicy chicken marinated in yoghurt and spices',                price: '₹420'            },
      { name: 'Tandoori Whole Chicken',desc: 'Half chicken marinated overnight and roasted in clay oven',    price: '₹680'            },
      { name: 'Malai Tikka',           desc: 'Creamy white marinade chicken, subtly spiced',                 price: '₹460'            },
      { name: 'Tandoori Prawns',       desc: 'Jumbo prawns marinated in masala and grilled',                 price: '₹580'            },
      { name: 'Tandoori Paneer',       desc: 'Thick slabs of cottage cheese grilled in tandoor',             price: '₹380', veg: true },
      { name: 'Seekh Kebab Platter',   desc: 'Assorted kebabs served with naan and chutney',                 price: '₹560'            },
    ],
  },
  {
    id: 'main', label: 'Main Course', icon: '🍛',
    items: [
      { name: 'Butter Chicken',      desc: 'Tender chicken in silky tomato-cream gravy',                     price: '₹460'             },
      { name: 'Rogan Josh',          desc: 'Slow-braised lamb in aromatic Kashmiri spices',                  price: '₹520'             },
      { name: 'Dal Makhani',         desc: 'Black lentils slow-cooked overnight with butter and cream',      price: '₹320', veg: true  },
      { name: 'Palak Paneer',        desc: 'Cottage cheese in a smooth, spiced spinach gravy',               price: '₹360', veg: true  },
      { name: 'Prawn Masala',        desc: 'Succulent prawns in a fiery coastal tomato masala',               price: '₹560'             },
      { name: 'Chicken Chettinad',   desc: 'South Indian dry-roast spice blend with tender chicken',         price: '₹480'             },
    ],
  },
  {
    id: 'biryani', label: 'Biryani', icon: '🌾',
    items: [
      { name: 'Mutton Biryani',       desc: 'Dum-cooked basmati with slow-braised mutton',                   price: '₹580'             },
      { name: 'Chicken Biryani',      desc: 'Fragrant saffron rice layered with spiced chicken',             price: '₹480'             },
      { name: 'Prawn Biryani',        desc: 'Coastal style biryani with plump marinated prawns',             price: '₹620'             },
      { name: 'Vegetable Biryani',    desc: 'Garden vegetables and paneer in aromatic basmati',              price: '₹360', veg: true  },
      { name: 'Hyderabadi Dum Gosht', desc: 'Royal Hyderabadi lamb dum biryani with saffron and rose',      price: '₹640'             },
      { name: 'Jeera Rice',           desc: 'Basmati steamed with cumin and ghee',                           price: '₹200', veg: true  },
    ],
  },
  {
    id: 'breads', label: 'Breads', icon: '🫓',
    items: [
      { name: 'Butter Naan',         desc: 'Soft leavened bread baked in clay oven with butter',            price: '₹80',  veg: true  },
      { name: 'Garlic Naan',         desc: 'Naan topped with golden garlic and fresh coriander',            price: '₹100', veg: true  },
      { name: 'Laccha Paratha',      desc: 'Multi-layered flaky whole wheat paratha',                       price: '₹90',  veg: true  },
      { name: 'Peshwari Naan',       desc: 'Sweet naan stuffed with coconut, almonds and sultanas',         price: '₹120', veg: true  },
      { name: 'Roti',                desc: 'Thin whole wheat bread, baked fresh each time',                 price: '₹60',  veg: true  },
      { name: 'Kulcha',              desc: 'Soft leavened bread stuffed with spiced potato',                price: '₹110', veg: true  },
    ],
  },
  {
    id: 'desserts', label: 'Desserts', icon: '🍮',
    items: [
      { name: 'Gulab Jamun',         desc: 'Soft milk dumplings in rose-cardamom syrup',                    price: '₹180', veg: true  },
      { name: 'Rasmalai',            desc: 'Chenna patties in chilled saffron milk',                        price: '₹200', veg: true  },
      { name: 'Kheer',               desc: 'Creamy rice pudding with cardamom and pistachios',              price: '₹160', veg: true  },
      { name: 'Kulfi Falooda',       desc: 'Indian ice cream with vermicelli and rose syrup',               price: '₹220', veg: true  },
      { name: 'Gajar Ka Halwa',      desc: 'Slow-cooked carrot halwa with ghee and cashews',                price: '₹190', veg: true  },
      { name: 'Shahi Tukda',         desc: 'Royal bread pudding soaked in sweetened milk and saffron',      price: '₹210', veg: true  },
    ],
  },
  {
    id: 'beverages', label: 'Beverages', icon: '🥛',
    items: [
      { name: 'Mango Lassi',         desc: 'Chilled yoghurt drink blended with Alphonso mango',             price: '₹160', veg: true  },
      { name: 'Rose Sharbat',        desc: 'Chilled rose water with basil seeds and lemon',                 price: '₹120', veg: true  },
      { name: 'Masala Chai',         desc: 'Spiced Indian tea with ginger and cardamom',                    price: '₹90',  veg: true  },
      { name: 'Fresh Lime Soda',     desc: 'Sparkling water with fresh lime and black salt',                price: '₹100', veg: true  },
      { name: 'Thandai',             desc: 'Chilled milk with almonds, rose, fennel and spices',            price: '₹180', veg: true  },
      { name: 'Mineral Water',       desc: 'Still or sparkling',                                            price: '₹60',  veg: true  },
    ],
  },
];

export default function Menu() {
  const [active, setActive] = useState('starters');
  const [prevActive, setPrevActive] = useState('starters');
  const sectionRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll('.section-fade').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleTabChange = (id: string) => {
    setPrevActive(active);
    setActive(id);
  };

  // Scroll active tab into view on mobile
  useEffect(() => {
    const activeTab = tabsRef.current?.querySelector(`[data-tab="${active}"]`) as HTMLElement;
    activeTab?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [active]);

  const current = categories.find((c) => c.id === active)!;

  return (
    <section id="menu" className="py-24 bg-cream-100 overflow-hidden" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-fade">
          <SectionHeading
            eyebrow="Our Menu"
            title="Crafted with Passion"
            subtitle="From smoky tandoors to slow-braised curries — a culinary journey across India."
          />
        </div>

        {/* Category tabs */}
        <div className="section-fade mb-10">
          <div
            ref={tabsRef}
            className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 justify-start sm:justify-center flex-nowrap px-1"
          >
            {categories.map((cat) => {
              const isActive = active === cat.id;
              return (
                <button
                  key={cat.id}
                  data-tab={cat.id}
                  onClick={() => handleTabChange(cat.id)}
                  className={`relative flex-shrink-0 px-4 sm:px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap group overflow-hidden ${
                    isActive
                      ? 'text-white shadow-lg shadow-primary-500/25'
                      : 'bg-white text-brown-700/80 border border-cream-300 hover:border-primary-500/40 hover:text-primary-600 hover:shadow-md hover:shadow-primary-500/10'
                  }`}
                >
                  {/* Animated fill background for active */}
                  <span
                    className={`absolute inset-0 rounded-full transition-all duration-400 ${
                      isActive
                        ? 'bg-gradient-to-r from-primary-600 to-primary-500 opacity-100'
                        : 'bg-gradient-to-r from-primary-600 to-primary-500 opacity-0 scale-75 group-hover:opacity-10 group-hover:scale-100'
                    }`}
                  />
                  <span className="relative flex items-center gap-1.5">
                    <span className="text-base leading-none">{cat.icon}</span>
                    {cat.label}
                  </span>
                  {/* Gold dot for active */}
                  {isActive && (
                    <span className="absolute -bottom-px left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold-400" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu items grid */}
        <div
          key={active}
          className="section-fade grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
          style={{ animation: prevActive !== active ? 'fadeInUp 0.35s ease forwards' : undefined }}
        >
          {current.items.map((item, i) => (
            <div
              key={item.name}
              className="group flex items-start gap-4 p-5 bg-white rounded-2xl border border-cream-300/80 hover:border-gold-400/50 hover:shadow-lg hover:shadow-brown-900/6 transition-all duration-300"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {/* Veg/nonveg dot */}
              <div className="flex-shrink-0 mt-1">
                <div
                  className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center ${
                    item.veg ? 'border-green-600' : 'border-red-600'
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full ${item.veg ? 'bg-green-600' : 'bg-red-600'}`} />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="font-serif font-semibold text-brown-900 text-[15px] leading-snug mb-1 group-hover:text-primary-600 transition-colors duration-200">
                  {item.name}
                </h4>
                <p className="text-brown-700/55 text-xs leading-relaxed">{item.desc}</p>
              </div>

              <div className="flex-shrink-0 self-start">
                <span className="text-primary-500 font-bold text-sm bg-primary-500/5 px-2 py-1 rounded-lg">
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="section-fade text-center text-brown-700/45 text-xs mt-10 tracking-wide">
          A curated selection — ask your server for daily specials and seasonal offerings.
        </p>
      </div>
    </section>
  );
}
