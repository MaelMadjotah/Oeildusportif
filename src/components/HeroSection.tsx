import { ArrowDown, ArrowRight } from 'lucide-react';
import type { PortfolioPhoto } from '../types/cms';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  heroPhoto: PortfolioPhoto;
  onExplorePortfolio: () => void;
  onStartProject: () => void;
}

export function HeroSection({
  heroPhoto,
  onExplorePortfolio,
  onStartProject,
}: HeroSectionProps) {
  return (
    <section
      id="accueil"
      aria-label="Présentation L'ŒIL DU SPORT"
      className="relative min-h-[92vh] lg:min-h-[96vh] w-full bg-[#080808] flex flex-col justify-between overflow-hidden pt-20"
    >
      {/* Background Cinematic Sports Photography — Positioned for sharp resolution & seamless dark fade */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div className="absolute inset-0 lg:left-[24%] overflow-hidden lg:[mask-image:linear-gradient(to_right,transparent_0%,black_26%,black_100%)]">
          <SafeImage
            src={heroPhoto.url}
            alt={heroPhoto.alt}
            width={1600}
            quality="auto:best"
            loading="eager"
            fetchPriority="high"
            style={{ objectPosition: heroPhoto.objectPosition || '50% 35%' }}
            className="w-full h-full object-cover animate-hero-drift opacity-75 lg:opacity-92"
          />
        </div>

        {/* Measured Contrast Scrims (Left obsidian fade for typography + Top/Bottom cinema framing) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/80 lg:via-[#080808]/55 to-[#080808]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/65"
        />
      </div>

      {/* Main Editorial Content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
          <div className="max-w-3xl">
            {/* Brand Signature Line */}
            <div className="animate-enter flex items-center gap-3.5 mb-6">
              <span className="inline-block w-8 sm:w-10 h-[2px] bg-[#FF5A1F] shrink-0" aria-hidden="true" />
              <p className="font-mono text-[11px] sm:text-[13px] tracking-[0.14em] sm:tracking-[0.2em] uppercase text-[#F3F3F3]">
                CAPTURER L&rsquo;INSTANT. RACONTER LE SPORT.
              </p>
            </div>

            {/* Monumental Hero Headline */}
            <h1 className="animate-enter-delay-1 font-display font-extrabold uppercase text-white text-5xl sm:text-7xl lg:text-[clamp(4.4rem,6.5vw,6.25rem)] leading-[0.93] tracking-[-0.01em]">
              LE SPORT SE VIT.
              <br />
              <span className="text-[#F3F3F3]">NOUS LE </span>
              <span className="text-[#FF5A1F]">CAPTURONS.</span>
            </h1>

            {/* Refined Subtitle */}
            <p className="animate-enter-delay-2 mt-7 max-w-xl text-base sm:text-lg lg:text-[19px] text-neutral-300 leading-relaxed font-normal">
              Photographie &amp; production audiovisuelle sportive. Nous donnons une
              image aux émotions et aux performances.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="animate-enter-delay-2 mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={onExplorePortfolio}
                className="group inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#FF5A1F] hover:bg-[#e54911] text-white text-xs sm:text-[13px] font-bold tracking-[0.16em] uppercase transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>DÉCOUVRIR NOS RÉALISATIONS</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center justify-center px-7 py-4 border border-white/30 hover:border-white hover:bg-white/5 text-white text-xs sm:text-[13px] font-bold tracking-[0.16em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                PARLONS DE VOTRE PROJET
              </button>
            </div>

            {/* Brand Values Editorial Strip (Unboxed typographic metadata) */}
            <div className="mt-14 pt-7 border-t border-white/12 flex flex-wrap items-center gap-x-3.5 sm:gap-x-6 gap-y-2 text-[11px] sm:text-xs text-neutral-400">
              <span className="font-mono tracking-[0.12em] sm:tracking-[0.16em] uppercase text-neutral-300 whitespace-nowrap">
                L&rsquo;ÉMOTION
              </span>
              <span aria-hidden="true" className="text-[#FF5A1F]">
                ·
              </span>
              <span className="font-mono tracking-[0.12em] sm:tracking-[0.16em] uppercase text-neutral-300 whitespace-nowrap">
                L&rsquo;EXIGENCE
              </span>
              <span aria-hidden="true" className="text-[#FF5A1F]">
                ·
              </span>
              <span className="font-mono tracking-[0.12em] sm:tracking-[0.16em] uppercase text-neutral-300 whitespace-nowrap">
                LE MOUVEMENT
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator & Original Work Credit */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-8 flex items-end justify-between gap-4">
        <button
          type="button"
          onClick={onExplorePortfolio}
          aria-label="Défiler vers le portfolio"
          className="group flex items-center gap-3.5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
        >
          <span className="relative flex flex-col items-center w-5 h-10 overflow-hidden">
            <span className="w-[1px] h-10 bg-white/20" aria-hidden="true" />
            <span
              className="absolute top-0 w-[1.5px] h-10 bg-[#FF5A1F] animate-scroll-line"
              aria-hidden="true"
            />
          </span>
          <span className="font-mono text-[11px] tracking-[0.22em] uppercase">
            DÉFILER
          </span>
          <ArrowDown
            className="w-3.5 h-3.5 text-[#FF5A1F] transition-transform duration-200 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </button>

        <p className="hidden sm:block font-mono text-[11px] tracking-[0.14em] uppercase text-neutral-400">
          {heroPhoto.title} · Réalisation originale L&rsquo;ŒIL DU SPORT
        </p>
      </div>
    </section>
  );
}
