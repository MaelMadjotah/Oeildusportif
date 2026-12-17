import { ArrowUpRight, Plus } from 'lucide-react';
import type { PartnerItem } from '../types/cms';
import { TARGET_PARTNERS } from '../data/defaultCms';
import { useReveal } from '../hooks/useReveal';
import { SafeImage } from './SafeImage';

interface PartnersSectionProps {
  partners: PartnerItem[];
  onStartCollaboration: () => void;
  onOpenAdminPartners: () => void;
}

export function PartnersSection({
  partners,
  onStartCollaboration,
  onOpenAdminPartners,
}: PartnersSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="collaborations"
      ref={ref}
      aria-labelledby="partners-heading"
      className={`reveal-section ${
        isVisible ? 'reveal-visible' : 'reveal-hidden'
      } relative bg-[#080808] py-24 lg:py-32 border-t border-white/10`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-white/10 items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-xs text-[#FF5A1F] tabular-nums tracking-[0.18em]">
                05
              </span>
              <span className="w-8 h-[1px] bg-white/25" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-neutral-400">
                COLLABORATIONS &amp; PARTENARIATS
              </span>
            </div>
            <h2
              id="partners-heading"
              className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[0.95]"
            >
              DONNONS UNE IMAGE À VOS AMBITIONS.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Chaque projet sportif possède son histoire. Nous accompagnons les acteurs du
              sport dans la création de contenus photographiques et audiovisuels capables
              de valoriser leurs événements, leurs performances et leur identité.
            </p>
          </div>
        </div>

        {/* 6 Target Partner Profiles */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10">
          {TARGET_PARTNERS.map((target) => (
            <div
              key={target.index}
              className="p-7 sm:p-8 border-r border-b border-white/10 bg-[#0b0b0b] hover:bg-[#131313] transition-colors duration-200"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#FF5A1F] tabular-nums">
                  {target.index}
                </span>
                <span className="w-6 h-[1px] bg-white/15" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-2xl sm:text-[28px] font-bold uppercase tracking-wide text-white">
                {target.label}
              </h3>
              <p className="mt-2.5 text-sm text-neutral-400 leading-relaxed">
                {target.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Real Partner Logos Showcase (Never invents fake partners) */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-400">
                ILS NOUS FONT CONFIANCE · ESPACE PARTENAIRES
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenAdminPartners}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-neutral-400 hover:text-[#FF5A1F] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <Plus className="w-3.5 h-3.5 text-[#FF5A1F]" aria-hidden="true" />
              <span>Ajouter un partenaire</span>
            </button>
          </div>

          {partners.length > 0 ? (
            <div
              data-testid="partners-logo-grid"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6"
            >
              {partners.map((partner) => {
                const content = (
                  <div className="h-28 bg-[#121212] border border-white/10 hover:border-white/30 transition-colors p-5 flex flex-col items-center justify-center text-center">
                    {partner.logoUrl ? (
                      <SafeImage
                        src={partner.logoUrl}
                        alt={`Logo ${partner.name}`}
                        width={320}
                        className="max-h-14 max-w-full object-contain"
                        fallbackLabel={partner.name}
                      />
                    ) : (
                      <span className="font-display text-xl font-bold uppercase tracking-wider text-white">
                        {partner.name}
                      </span>
                    )}
                    {partner.category && (
                      <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                        {partner.category}
                      </span>
                    )}
                  </div>
                );

                return partner.websiteUrl ? (
                  <a
                    key={partner.id}
                    href={partner.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visiter le site de ${partner.name}`}
                  >
                    {content}
                  </a>
                ) : (
                  <div key={partner.id}>{content}</div>
                );
              })}
            </div>
          ) : (
            <div className="bg-[#111111] border border-white/10 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
                  Espace réservé aux futurs partenaires officiels
                </h3>
                <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                  L&rsquo;ŒIL DU SPORT choisit l&rsquo;authenticité : aucun logo fictif
                  n&rsquo;est affiché ici. Les logos de nos clubs, fédérations et
                  organisateurs partenaires y sont publiés au fil de nos collaborations
                  réelles.
                </p>
              </div>
              <button
                type="button"
                onClick={onStartCollaboration}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#FF5A1F] hover:bg-[#e54911] text-white text-xs font-bold tracking-[0.16em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Devenir partenaire</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
