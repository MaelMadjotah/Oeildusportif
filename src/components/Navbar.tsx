import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'accueil', label: 'ACCUEIL' },
  { id: 'portfolio', label: 'PORTFOLIO' },
  { id: 'videographie', label: 'VIDÉOGRAPHIE' },
  { id: 'services', label: 'SERVICES' },
  { id: 'a-propos', label: 'À PROPOS' },
];

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#080808]/92 backdrop-blur-md border-b border-white/10'
            : 'bg-gradient-to-b from-[#080808]/90 via-[#080808]/45 to-transparent'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-16 lg:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('accueil');
            }}
            className="flex items-center gap-3 text-white hover:text-[#F3F3F3] transition-colors whitespace-nowrap shrink-0"
            aria-label="L'ŒIL DU SPORT — Retour à l'accueil"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <circle cx="16" cy="16" r="13.5" stroke="#FFFFFF" strokeWidth="1.75" />
              <path
                d="M7.5 16C10 11.8 12.8 10 16 10C19.2 10 22 11.8 24.5 16C22 20.2 19.2 22 16 22C12.8 22 10 20.2 7.5 16Z"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              <circle cx="16" cy="16" r="3.2" fill="#FF5A1F" />
            </svg>
            <span className="font-display text-xl lg:text-2xl font-extrabold tracking-[0.08em] uppercase">
              L&rsquo;ŒIL DU SPORT
            </span>
          </a>

          {/* Zone 2: 5 Single-line Navigation Links */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`relative py-1 text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#FF5A1F] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action (Desktop) + Hamburger (Mobile) */}
          <div className="flex items-center shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('contact');
              }}
              className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 bg-[#FF5A1F] hover:bg-[#e44911] text-white text-xs font-bold tracking-[0.16em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              CONTACT
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Ouvrir le menu de navigation"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-white hover:text-[#FF5A1F] transition-colors"
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
          className="fixed inset-0 z-50 bg-[#080808] flex flex-col justify-between px-6 py-5 lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="font-display text-xl font-extrabold tracking-[0.08em] uppercase text-white">
              L&rsquo;ŒIL DU SPORT
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Fermer le menu de navigation"
              className="inline-flex items-center justify-center w-11 h-11 text-white hover:text-[#FF5A1F] transition-colors"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Navigation mobile" className="flex flex-col gap-5 my-auto py-8">
            {[...NAV_ITEMS, { id: 'contact', label: 'CONTACT' }].map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="group flex items-baseline gap-4 py-1"
              >
                <span className="font-mono text-xs text-[#FF5A1F] tabular-nums">
                  0{idx + 1}
                </span>
                <span
                  className={`font-display text-4xl font-bold uppercase tracking-wide transition-colors ${
                    activeSection === item.id
                      ? 'text-[#FF5A1F]'
                      : 'text-white group-hover:text-[#FF5A1F]'
                  }`}
                >
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="border-t border-white/10 pt-5 flex items-center justify-between text-xs text-neutral-400">
            <span className="tracking-[0.14em] uppercase">
              CAPTURER L&rsquo;INSTANT. RACONTER LE SPORT.
            </span>
          </div>
        </div>
      )}
    </>
  );
}
