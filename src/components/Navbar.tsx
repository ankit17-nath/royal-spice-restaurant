import { useState, useEffect } from 'react';
import { Menu, X, UtensilsCrossed } from 'lucide-react';

const navLinks = [
  { label: 'Home',    href: '#home' },
  { label: 'About',   href: '#about' },
  { label: 'Menu',    href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (href: string) => {
    setMobileOpen(false);
    setActiveLink(href);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-brown-900/90 backdrop-blur-xl shadow-2xl shadow-black/40 border-b border-white/5 py-3'
          : 'bg-gradient-to-b from-black/50 to-transparent py-5'
      }`}
    >
      {/* Gold top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleLink('#home')}
          className="flex items-center gap-3 group"
        >
          <div className="relative w-10 h-10 rounded-full bg-gold-400 flex items-center justify-center shadow-lg shadow-gold-400/30 group-hover:shadow-gold-400/50 transition-shadow duration-300">
            <UtensilsCrossed size={19} className="text-brown-900" />
          </div>
          <div className="leading-tight text-left">
            <span className="block font-serif font-bold text-white text-[17px] leading-none tracking-wide group-hover:text-gold-200 transition-colors duration-300">
              The Royal Spice
            </span>
            <span className="block text-gold-400 text-[9px] tracking-[0.3em] uppercase font-medium mt-0.5">
              Fine Dining
            </span>
          </div>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleLink(link.href)}
              className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 rounded-md group ${
                activeLink === link.href
                  ? 'text-gold-400'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              {link.label}
              {/* Hover / active underline */}
              <span
                className={`absolute bottom-1 left-4 right-4 h-[1.5px] bg-gold-400 rounded-full transition-all duration-300 origin-center ${
                  activeLink === link.href
                    ? 'scale-x-100 opacity-100'
                    : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-60'
                }`}
              />
            </button>
          ))}
        </nav>

        {/* Book Table CTA */}
        <div className="hidden md:block">
          <button
            onClick={() => handleLink('#reservation')}
            className="relative px-5 py-2.5 overflow-hidden text-sm font-semibold tracking-wider rounded-lg group"
          >
            {/* Gold border */}
            <span className="absolute inset-0 rounded-lg border border-gold-400/70 group-hover:border-gold-400 transition-colors duration-300" />
            {/* Fill on hover */}
            <span className="absolute inset-0 rounded-lg bg-gold-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <span className="relative text-gold-400 group-hover:text-brown-900 transition-colors duration-300">
              Book a Table
            </span>
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden text-white/90 hover:text-gold-400 transition-colors duration-200 p-1"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ease-in-out ${
          mobileOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-brown-900/97 backdrop-blur-xl px-4 pt-3 pb-7 flex flex-col border-t border-white/8">
          {navLinks.map((link, i) => (
            <button
              key={link.href}
              onClick={() => handleLink(link.href)}
              className="text-left py-3.5 px-3 font-medium border-b border-white/6 transition-all duration-200 group flex items-center justify-between"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <span className={activeLink === link.href ? 'text-gold-400' : 'text-white/75 group-hover:text-white'}>
                {link.label}
              </span>
              {activeLink === link.href && (
                <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
              )}
            </button>
          ))}
          <button
            onClick={() => handleLink('#reservation')}
            className="mt-5 py-3.5 bg-gold-400 text-brown-900 font-semibold rounded-xl text-center tracking-wide text-sm hover:bg-gold-300 transition-colors duration-200 shadow-lg shadow-gold-400/20"
          >
            Book a Table
          </button>
        </div>
      </div>
    </header>
  );
}
