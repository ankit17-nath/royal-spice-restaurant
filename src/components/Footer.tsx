import { UtensilsCrossed, MapPin, Phone, Mail, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

const quickLinks = [
  { label: 'Home',             href: '#home' },
  { label: 'About Us',         href: '#about' },
  { label: 'Our Menu',         href: '#menu' },
  { label: 'Gallery',          href: '#gallery' },
  { label: 'Guest Reviews',    href: '#reviews' },
  { label: 'Book a Table',     href: '#reservation' },
  { label: 'Contact',          href: '#contact' },
];

const socials = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Facebook,  label: 'Facebook',  href: '#' },
  { icon: Twitter,   label: 'Twitter',   href: '#' },
  { icon: Youtube,   label: 'YouTube',   href: '#' },
];

export default function Footer() {
  const handleLink = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-brown-900 border-t border-white/5 pt-16 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-full bg-gold-400 flex items-center justify-center">
                <UtensilsCrossed size={18} className="text-brown-900" />
              </div>
              <div className="leading-tight">
                <span className="block font-serif font-bold text-white text-lg leading-none">The Royal Spice</span>
                <span className="block text-gold-400 text-[10px] tracking-[0.2em] uppercase">Fine Dining</span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5">
              Authentic Flavors, Memorable Experiences. Where every meal is a journey through India's rich culinary heritage.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-gold-400 hover:border-gold-400/40 transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-serif font-semibold text-white mb-4 text-base">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleLink(link.href)}
                    className="text-white/50 hover:text-gold-400 text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-semibold text-white mb-4 text-base">Contact</h4>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-2.5 text-white/50 text-sm">
                <MapPin size={15} className="text-gold-400 flex-shrink-0 mt-0.5" />
                <span>12, Rajmahal Road, Connaught Place, New Delhi – 110001</span>
              </li>
              <li>
                <a href="tel:+918777267921" className="flex items-center gap-2.5 text-white/50 hover:text-gold-400 text-sm transition-colors">
                  <Phone size={15} className="text-gold-400 flex-shrink-0" />
                  +91 87772 67921
                </a>
              </li>
              <li>
                <a href="mailto:info@theroyalspice.in" className="flex items-center gap-2.5 text-white/50 hover:text-gold-400 text-sm transition-colors">
                  <Mail size={15} className="text-gold-400 flex-shrink-0" />
                  info@theroyalspice.in
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif font-semibold text-white mb-4 text-base">Opening Hours</h4>
            <ul className="space-y-2.5 text-sm text-white/50">
              <li>
                <span className="block text-white/70">Mon – Thu</span>
                12 PM – 3:30 PM · 7 PM – 11 PM
              </li>
              <li>
                <span className="block text-white/70">Fri – Sat</span>
                12 PM – 3:30 PM · 7 PM – 11:30 PM
              </li>
              <li>
                <span className="block text-white/70">Sunday</span>
                12 PM – 4 PM · 7 PM – 10:30 PM
              </li>
            </ul>
          </div>
        </div>

        {/* Gold divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gold-400/30 to-transparent mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-white/35 text-xs">
          <p>&copy; {new Date().getFullYear()} The Royal Spice. All rights reserved.</p>
          <p>Crafted with passion for authentic Indian cuisine.</p>
        </div>
      </div>
    </footer>
  );
}
