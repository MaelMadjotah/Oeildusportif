import { ArrowRight } from 'lucide-react';
import { FOUNDER_PORTRAIT_URL } from '../data/defaultCms';
import { useReveal } from '../hooks/useReveal';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  locationLabel: string;
  onContactFounder: () => void;
}

export function AboutSection({
  locationLabel,
  onContactFounder,
}: AboutSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="a-propos"
      ref={ref}
      aria-labelledby="about-heading"
      className={`reveal-section ${
        isVisible ? 'reveal-visible' : 'reveal-hidden'
      } relative bg-[#141414] py-24 lg:py-32 border-t border-white/10`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Founder Personal Portrait — Exclusive to À Propos, Natural Unaltered Framing */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="relative overflow-hidden bg-[#080808] border border-white/10 aspect-[4/5]">
                <SafeImage
                  src={FOUNDER_PORTRAIT_URL}
                  alt="Portrait personnel du fondateur de L'ŒIL DU SPORT"
                  width={1200}
                  quality="auto:best"
                  style={{ objectPosition: '50% 22%' }}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Clean unboxed editorial caption under portrait */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.12em] text-neutral-400">
                <span className="text-neutral-200 whitespace-nowrap">
                  Fondateur · L&rsquo;ŒIL DU SPORT
                </span>
                <span className="text-[#FF5A1F] whitespace-nowrap">
                  {locationLabel.split('&')[0]?.trim() || locationLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Editorial Narrative Column */}
          <div className="lg:col-span-7 lg:pl-6">
            <div className="flex items-center gap-3 mb-5">
              <span className="font-mono text-xs text-[#FF5A1F] tabular-nums tracking-[0.18em]">
                04
              </span>
              <span className="w-8 h-[1px] bg-white/25" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-neutral-400">
                À PROPOS
              </span>
            </div>

            <h2
              id="about-heading"
              className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[0.95]"
            >
              DERRIÈRE L&rsquo;OBJECTIF
            </h2>

            <div className="mt-8 space-y-5 text-base sm:text-[17px] text-[#E5E5E5] leading-[1.75] max-w-2xl">
              <p>
                Je suis le fondateur de <strong className="text-white font-semibold">L&rsquo;ŒIL DU SPORT</strong>,
                un projet né de ma passion pour le sport, l&rsquo;image et la création
                audiovisuelle.
              </p>
              <p>
                À travers la photographie et la vidéo, mon objectif est de capturer bien
                plus qu&rsquo;une simple action : raconter une histoire, transmettre une
                émotion et immortaliser les moments qui rendent chaque événement unique.
              </p>
              <p>
                J&rsquo;accorde une importance particulière aux détails, à l&rsquo;instant
                décisif et à l&rsquo;atmosphère qui se dégage de chaque rencontre sportive.
              </p>
              <p>
                L&rsquo;ŒIL DU SPORT est avant tout une vision : mettre l&rsquo;image au
                service du sport et de ceux qui le font vivre.
              </p>
            </div>

            {/* Brand Signature */}
            <div className="mt-10 pt-8 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.04em] text-white">
                  « CHAQUE IMAGE RACONTE UNE HISTOIRE. »
                </p>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-[#FF5A1F]">
                  L&rsquo;ŒIL DU SPORT
                </p>
              </div>

              <button
                type="button"
                onClick={onContactFounder}
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 border border-white/25 hover:border-[#FF5A1F] hover:bg-[#FF5A1F] text-white text-xs font-bold tracking-[0.16em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Échanger ensemble</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
