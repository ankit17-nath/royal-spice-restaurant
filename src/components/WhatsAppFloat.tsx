import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const PHONE    = '918777267921';
const WA_URL   = `https://wa.me/${PHONE}?text=${encodeURIComponent('Hello, I would like to reserve a table.')}`;

export default function WhatsAppFloat() {
  const [open,    setOpen]    = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={`fixed bottom-6 right-5 z-50 flex flex-col items-end gap-3 transition-all duration-500 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      {/* Chat card */}
      <div
        className={`transition-all duration-350 ease-out ${
          open
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 translate-y-3 scale-95 pointer-events-none'
        }`}
      >
        <div className="relative w-72 bg-white rounded-2xl shadow-2xl shadow-black/25 border border-cream-200 overflow-hidden">
          {/* Header */}
          <div className="flex items-center gap-3 bg-green-700 px-4 py-3.5">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
              <WhatsAppIcon size={20} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-white text-sm leading-tight truncate">The Royal Spice</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-300 flex-shrink-0" />
                <p className="text-white/75 text-[11px]">Typically replies within minutes</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-white/70 hover:text-white transition-colors ml-1"
              aria-label="Close chat"
            >
              <X size={16} />
            </button>
          </div>

          {/* Message bubble */}
          <div className="px-4 py-5 bg-[#e5ddd5]">
            <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm max-w-[85%]">
              <p className="text-brown-800 text-sm leading-relaxed">
                Hello! Welcome to <strong>The Royal Spice</strong>. How can we help you today?
              </p>
              <p className="text-brown-700/40 text-[10px] text-right mt-1.5">11:30 AM ✓✓</p>
            </div>
          </div>

          {/* CTA */}
          <div className="px-4 pb-4 pt-3 bg-[#f0f0f0] border-t border-black/8">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-xl transition-all duration-300 shadow-md shadow-green-600/25 hover:shadow-green-600/40 hover:-translate-y-0.5 group"
            >
              <WhatsAppIcon size={16} className="text-white" />
              Start Chat
            </a>
          </div>
        </div>
      </div>

      {/* FAB */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Chat on WhatsApp"
        className="relative w-[56px] h-[56px] rounded-full bg-green-600 hover:bg-green-500 flex items-center justify-center shadow-xl shadow-green-700/40 hover:shadow-green-600/50 transition-all duration-300 hover:scale-110 active:scale-95"
      >
        {/* Pulse rings */}
        {!open && (
          <>
            <span className="absolute inset-0 rounded-full bg-green-600 opacity-40 animate-ping" />
            <span className="absolute -inset-1 rounded-full bg-green-600/20 animate-ping" style={{ animationDelay: '0.3s' }} />
          </>
        )}

        {/* Icon */}
        <span className={`transition-all duration-300 ${open ? 'opacity-0 scale-75 rotate-90 absolute' : 'opacity-100 scale-100 rotate-0'}`}>
          <WhatsAppIcon size={26} className="text-white" />
        </span>
        <span className={`transition-all duration-300 ${open ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-75 rotate-90 absolute'}`}>
          <X size={22} className="text-white" />
        </span>
      </button>
    </div>
  );
}

function WhatsAppIcon({ size = 24, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M16.003 2.667C8.636 2.667 2.667 8.636 2.667 16c0 2.338.626 4.626 1.812 6.625L2.667 29.333l6.876-1.794A13.264 13.264 0 0016.003 29.333c7.367 0 13.33-5.97 13.33-13.333S23.37 2.667 16.003 2.667zm0 24.267a11.013 11.013 0 01-5.617-1.54l-.401-.239-4.082 1.064 1.087-3.97-.263-.408A10.945 10.945 0 015.04 16C5.04 9.912 9.912 5.04 16.003 5.04 22.09 5.04 26.96 9.912 26.96 16c0 6.088-4.873 10.934-10.957 10.934zm6.001-8.195c-.328-.165-1.944-.96-2.245-1.07-.3-.11-.519-.165-.737.165-.218.328-.845 1.07-1.036 1.289-.191.218-.382.246-.71.082-.328-.165-1.385-.51-2.638-1.627-.975-.87-1.633-1.944-1.824-2.272-.191-.328-.02-.505.143-.669.147-.147.328-.383.492-.574.165-.191.218-.328.328-.547.11-.218.055-.41-.027-.574-.082-.165-.737-1.779-1.01-2.436-.264-.636-.534-.55-.737-.56l-.628-.01c-.218 0-.574.082-.874.41-.3.328-1.145 1.12-1.145 2.73 0 1.612 1.173 3.17 1.337 3.388.165.218 2.31 3.527 5.6 4.944.782.337 1.393.538 1.868.69.785.25 1.5.214 2.064.13.629-.094 1.944-.795 2.218-1.563.273-.768.273-1.426.191-1.563-.082-.137-.3-.218-.628-.383z" />
    </svg>
  );
}
