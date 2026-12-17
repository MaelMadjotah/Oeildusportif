import { ArrowRight } from 'lucide-react';
import type { ServiceItem } from '../types/cms';
import { useReveal } from '../hooks/useReveal';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  services: ServiceItem[];
  onSelectServiceForContact: (serviceTitle: string) => void;
}

export function ServicesSection({
  services,
  onSelectServiceForContact,
}: ServicesSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="services"
      ref={ref}
      aria-labelledby="services-heading"
      className={`reveal-section ${
        isVisible ? 'reveal-visible' : 'reveal-hidden'
      } relative bg-[#080808] py-24 lg:py-32 border-t border-white/10`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-xs text-[#FF5A1F] tabular-nums tracking-[0.18em]">
                03
              </span>
              <span className="w-8 h-[1px] bg-white/25" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-neutral-400">
                ACCOMPAGNEMENT SUR MESURE
              </span>
            </div>
            <h2
              id="services-heading"
              className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[0.95]"
            >
              NOS PRESTATIONS
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-neutral-300 leading-relaxed lg:text-right">
            Quatre expertises complémentaires pensées pour répondre aux exigences des
            clubs, fédérations, organisateurs d&rsquo;événements, marques et athlètes.
          </p>
        </div>

        {/* 2x2 Editorial Commercial Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {services.map((service) => (
            <article
              key={service.id}
              className="group bg-[#121212] border border-white/10 hover:border-white/25 transition-colors duration-300 flex flex-col overflow-hidden"
            >
              {/* Illustrative Visual — clearly distinguished from original portfolio shots */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0a0a0a]">
                <SafeImage
                  src={service.imageUrl}
                  alt={service.imageAlt}
                  width={1000}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/15 to-transparent"
                />
                <div className="absolute top-4 left-5 right-5 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em]">
                  <span className="text-[#FF5A1F] font-medium tabular-nums bg-[#080808]/80 px-2.5 py-1">
                    {service.number}
                  </span>
                  {service.isIllustration && (
                    <span className="text-neutral-300 bg-[#080808]/80 px-2.5 py-1">
                      Illustration prestation
                    </span>
                  )}
                </div>
              </div>

              {/* Commercial Copy & Action */}
              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-display text-3xl font-extrabold uppercase tracking-wide text-white leading-tight">
                    <span className="text-[#FF5A1F] font-mono text-lg mr-2 tabular-nums">
                      {service.number}
                    </span>
                    <span className="text-white/30 mr-2" aria-hidden="true">
                      —
                    </span>
                    {service.title}
                  </h3>
                  <p className="mt-3.5 text-sm sm:text-base text-neutral-300 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectServiceForContact(service.title)}
                    className="group/btn inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] uppercase text-white hover:text-[#FF5A1F] transition-colors cursor-pointer"
                  >
                    <span>Demander cette prestation</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#FF5A1F] transition-transform duration-200 group-hover/btn:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
