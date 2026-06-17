import { useEffect, useRef } from 'react';
import { Star, Quote } from 'lucide-react';
import SectionHeading from './SectionHeading';

const reviews = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai',
    rating: 5,
    text: 'The Mutton Biryani is simply unmatched! The fragrance, the spices, the tenderness of the meat — it transported me straight back to my grandmother\'s kitchen. Absolutely outstanding.',
    avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150',
    date: 'March 2024',
  },
  {
    name: 'Rahul Nair',
    location: 'Bangalore',
    rating: 5,
    text: 'We celebrated our anniversary here and the experience was magical. The Butter Chicken was silky and rich, and the staff made us feel like royalty throughout. Already planning our next visit.',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    date: 'February 2024',
  },
  {
    name: 'Anjali Verma',
    location: 'Delhi',
    rating: 5,
    text: 'The ambience is stunning — it feels like dining in a Rajasthani palace. The Paneer Tikka was incredibly fresh, and the Laccha Paratha was perfectly layered. A must-visit for Indian food lovers!',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    date: 'January 2024',
  },
  {
    name: 'Vikram Patel',
    location: 'Ahmedabad',
    rating: 5,
    text: 'Brought my entire family for a birthday dinner. The Hyderabadi Dum Biryani was royal — each grain of rice was perfectly cooked. The service was warm and attentive. Truly a 5-star experience.',
    avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=150',
    date: 'December 2023',
  },
  {
    name: 'Meera Krishnan',
    location: 'Chennai',
    rating: 5,
    text: 'The Chettinad Chicken was the best I\'ve ever had outside Tamil Nadu. Deep, complex spices executed with such skill. The Rasmalai was a heavenly end to a perfect meal. Highly recommend.',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
    date: 'November 2023',
  },
  {
    name: 'Aryan Mehta',
    location: 'Pune',
    rating: 5,
    text: 'I\'ve dined at many Indian restaurants across the world, but The Royal Spice stands apart. The Rogan Josh was a revelation — bold, fragrant, and perfectly balanced. This place deserves every star.',
    avatar: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=150',
    date: 'October 2023',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? 'text-gold-400 fill-gold-400' : 'text-white/20'}
        />
      ))}
    </div>
  );
}

export default function Reviews() {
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
    <section id="reviews" className="py-24 bg-cream-200" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-fade">
          <SectionHeading
            eyebrow="Guest Reviews"
            title="Words from Our Guests"
            subtitle="Every meal is a memory. Here's what our guests say about their royal experience."
          />
        </div>

        <div className="section-fade grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className="bg-white rounded-2xl p-6 border border-cream-300 hover:border-gold-400/50 hover:shadow-lg transition-all duration-300 flex flex-col"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {/* Quote icon */}
              <Quote size={28} className="text-gold-400/60 mb-4 flex-shrink-0" />

              {/* Review text */}
              <p className="text-brown-700/80 text-sm leading-relaxed flex-1 mb-5 italic">
                "{review.text}"
              </p>

              {/* Divider */}
              <div className="h-px bg-cream-300 mb-4" />

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-gold-400/30 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-serif font-semibold text-brown-900 text-sm truncate">{review.name}</p>
                  <p className="text-brown-700/50 text-xs">{review.location}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <StarRating rating={review.rating} />
                  <span className="text-brown-700/40 text-[10px]">{review.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary bar */}
        <div className="section-fade mt-14 bg-brown-900 rounded-2xl px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <p className="font-serif text-5xl font-bold text-gold-400">4.9</p>
            <p className="text-white/60 text-sm mt-1">Average Rating</p>
          </div>
          <div className="h-px sm:h-16 w-20 sm:w-px bg-white/10" />
          <div className="text-center">
            <p className="font-serif text-5xl font-bold text-white">2,400+</p>
            <p className="text-white/60 text-sm mt-1">Happy Guests</p>
          </div>
          <div className="h-px sm:h-16 w-20 sm:w-px bg-white/10" />
          <div className="text-center sm:text-right">
            <div className="flex justify-center sm:justify-end gap-1 mb-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={20} className="text-gold-400 fill-gold-400" />
              ))}
            </div>
            <p className="text-white/60 text-sm">Rated on Google & Zomato</p>
          </div>
        </div>
      </div>
    </section>
  );
}
