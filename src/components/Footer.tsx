import { SlidersHorizontal } from 'lucide-react';
import type { SiteSettings } from '../types/cms';

interface FooterProps {
  settings: SiteSettings;
  onNavigate: (sectionId: string) => void;
  onOpenAdmin: () => void;
}

export function Footer({ settings, onNavigate, onOpenAdmin }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#080808] border-t border-white/10 py-14">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 border-b border-white/10">
          <div>
            <p className="font-display text-2xl font-extrabold tracking-[0.08em] uppercase text-white">
              L&rsquo;ŒIL DU SPORT
            </p>
            <p className="mt-1.5 font-mono text-xs tracking-[0.18em] uppercase text-[#FF5A1F]">
              CAPTURER L&rsquo;INSTANT. RACONTER LE SPORT.
            </p>
          </div>

          <nav
            aria-label="Navigation pied de page"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-mono uppercase tracking-[0.14em] text-neutral-400"
          >
            {[
              { id: 'accueil', label: 'Accueil' },
              { id: 'portfolio', label: 'Portfolio' },
              { id: 'videographie', label: 'Vidéographie' },
              { id: 'services', label: 'Services' },
              { id: 'a-propos', label: 'À propos' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© {year} L&rsquo;ŒIL DU SPORT — Tous droits réservés.</span>
            <span aria-hidden="true">·</span>
            <span>{settings.locationLabel}</span>
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400 hover:text-[#FF5A1F] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Administration du site</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
