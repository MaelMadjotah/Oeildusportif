import { ArrowUpRight, Maximize2, Plus } from 'lucide-react';
import type { PortfolioPhoto, PortfolioProject } from '../types/cms';
import { filterPhotosByCategory } from '../utils/cmsLogic';
import { useReveal } from '../hooks/useReveal';
import { SafeImage } from './SafeImage';

interface PortfolioSectionProps {
  categories: string[];
  photos: PortfolioPhoto[];
  projects: PortfolioProject[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onOpenLightbox: (photo: PortfolioPhoto, filteredList: PortfolioPhoto[]) => void;
  onOpenProject: (project: PortfolioProject) => void;
  onOpenContact: (prefillService?: string) => void;
  onOpenAdmin: () => void;
}

function getEditorialLayoutClasses(index: number, photo: PortfolioPhoto, total: number): {
  wrapper: string;
  aspect: string;
} {
  if (total === 1) {
    return {
      wrapper: 'md:col-span-8 lg:col-span-7',
      aspect: photo.orientation === 'square' ? 'aspect-square' : 'aspect-[4/5]',
    };
  }

  // Signature 5-photo asymmetric magazine composition
  if (index === 0) {
    return {
      wrapper: 'md:col-span-7 lg:col-span-7',
      aspect: photo.orientation === 'square' ? 'aspect-[4/4]' : 'aspect-[4/5]',
    };
  }
  if (index === 1) {
    return {
      wrapper: 'md:col-span-5 lg:col-span-5 lg:mt-20',
      aspect: 'aspect-[4/5]',
    };
  }
  if (index === 2) {
    return {
      wrapper: 'md:col-span-6 lg:col-span-4',
      aspect: photo.orientation === 'tall' ? 'aspect-[3/4]' : 'aspect-[4/5]',
    };
  }
  if (index === 3) {
    return {
      wrapper: 'md:col-span-6 lg:col-span-4 lg:mt-12',
      aspect: 'aspect-[3/4]',
    };
  }
  if (index === 4) {
    return {
      wrapper: 'md:col-span-12 lg:col-span-4 lg:mt-24',
      aspect: photo.orientation === 'square' ? 'aspect-square' : 'aspect-[4/5]',
    };
  }

  // Scalable editorial rhythm for newly added CMS photographs
  const mod = (index - 5) % 3;
  if (mod === 0) {
    return {
      wrapper: 'md:col-span-7 lg:col-span-7',
      aspect: photo.orientation === 'landscape' ? 'aspect-[16/10]' : 'aspect-[4/5]',
    };
  }
  if (mod === 1) {
    return {
      wrapper: 'md:col-span-5 lg:col-span-5 lg:mt-12',
      aspect: photo.orientation === 'landscape' ? 'aspect-[4/3]' : 'aspect-[4/5]',
    };
  }
  return {
    wrapper: 'md:col-span-12 lg:col-span-6',
    aspect: photo.orientation === 'landscape' ? 'aspect-[16/10]' : 'aspect-[4/5]',
  };
}

export function PortfolioSection({
  categories,
  photos,
  projects,
  selectedCategory,
  onSelectCategory,
  onOpenLightbox,
  onOpenProject,
  onOpenContact,
  onOpenAdmin,
}: PortfolioSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  // Put the 4 non-hero photos first + hero photo included in gallery so every original photograph shines in editorial order
  const orderedPhotos = [...photos].sort((a, b) => {
    const order = ['photo-01', 'photo-04', 'photo-02', 'photo-03', 'photo-05'];
    const idxA = order.indexOf(a.id);
    const idxB = order.indexOf(b.id);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return 0;
  });

  const filteredPhotos = filterPhotosByCategory(orderedPhotos, selectedCategory);
  const filterTabs = ['TOUT', ...categories];

  return (
    <section
      id="portfolio"
      ref={ref}
      aria-labelledby="portfolio-heading"
      className={`reveal-section ${
        isVisible ? 'reveal-visible' : 'reveal-hidden'
      } relative bg-[#080808] py-24 lg:py-32 border-t border-white/10`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-xs text-[#FF5A1F] tabular-nums tracking-[0.18em]">
                01
              </span>
              <span className="w-8 h-[1px] bg-white/25" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-neutral-400">
                PORTFOLIO PHOTOGRAPHIQUE
              </span>
            </div>
            <h2
              id="portfolio-heading"
              className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[0.95]"
            >
              NOS RÉALISATIONS
            </h2>
          </div>

          <div className="max-w-md lg:text-right">
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Sélection de photographies sportives originales réalisées en bord de
              terrain. Cliquez sur chaque cliché pour l&rsquo;ouvrir en grand format ou
              explorer le projet associé.
            </p>
            <p className="mt-2 font-mono text-xs text-neutral-400 tabular-nums">
              {String(filteredPhotos.length).padStart(2, '0')} photographie
              {filteredPhotos.length > 1 ? 's' : ''} affichée
              {filteredPhotos.length > 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* Category Filter Tabs (Interactive functional buttons, zero static pills) */}
        <div
          role="tablist"
          aria-label="Filtrer les photographies par discipline"
          className="mt-8 flex flex-nowrap md:flex-wrap items-center gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0"
        >
          {filterTabs.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === 'TOUT'
                ? orderedPhotos.length
                : filterPhotosByCategory(orderedPhotos, category).length;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(category)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer border ${
                  active
                    ? 'bg-[#FF5A1F] border-[#FF5A1F] text-white'
                    : 'bg-[#121212] border-white/10 text-neutral-300 hover:border-white/30 hover:text-white'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-[10px] tabular-nums ${
                    active ? 'text-white/90' : 'text-neutral-500'
                  }`}
                >
                  {String(count).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Gallery */}
        {filteredPhotos.length > 0 ? (
          <div
            data-testid="portfolio-grid"
            className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start"
          >
            {filteredPhotos.map((photo, index) => {
              const { wrapper, aspect } = getEditorialLayoutClasses(
                index,
                photo,
                filteredPhotos.length,
              );
              const linkedProject = projects.find((p) => p.id === photo.projectId);

              return (
                <article key={photo.id} className={`group ${wrapper}`}>
                  <div className="relative overflow-hidden bg-[#121212] border border-white/10">
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(photo, filteredPhotos)}
                      aria-label={`Ouvrir la photographie ${photo.title} en grand format`}
                      className={`block w-full ${aspect} overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5A1F]`}
                    >
                      <SafeImage
                        src={photo.url}
                        alt={photo.alt}
                        width={index < 2 ? 1400 : 1000}
                        quality="auto:best"
                        loading={index < 2 ? 'eager' : 'lazy'}
                        style={{ objectPosition: photo.objectPosition || '50% 40%' }}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />
                      {/* Subtle hover scrim + expand affordance */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-[#080808]/10 to-transparent opacity-40 group-hover:opacity-75 transition-opacity duration-300"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-4 right-4 w-10 h-10 bg-[#080808]/80 border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </button>
                  </div>

                  {/* Clean Unboxed Editorial Metadata below frame */}
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] font-mono tracking-[0.14em] uppercase text-neutral-400">
                        <span className="text-[#FF5A1F] tabular-nums">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">/</span>
                        <span className="truncate">{photo.category}</span>
                        {photo.isOriginalWork && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-neutral-300">Réalisation originale</span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-1.5 font-display text-2xl sm:text-[26px] font-bold uppercase tracking-wide text-white leading-tight">
                        {photo.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-neutral-400 leading-relaxed line-clamp-2">
                        {photo.caption}
                      </p>
                    </div>

                    {linkedProject && (
                      <button
                        type="button"
                        onClick={() => onOpenProject(linkedProject)}
                        aria-label={`Voir la fiche du projet ${linkedProject.title}`}
                        className="mt-1 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.12em] text-neutral-300 hover:text-[#FF5A1F] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
                      >
                        <span>Projet</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Honest Empty State when a category has no published photos yet */
          <div className="mt-12 border border-white/10 bg-[#111111] p-10 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#FF5A1F]">
                Catégorie · {selectedCategory}
              </p>
              <h3 className="mt-3 font-display text-3xl sm:text-4xl font-bold uppercase text-white">
                Prochaines réalisations à venir
              </h3>
              <p className="mt-3 text-sm sm:text-base text-neutral-300 leading-relaxed">
                Aucune photographie n&rsquo;est encore publiée dans la rubrique{' '}
                <strong className="text-white font-medium">{selectedCategory}</strong>.
                Nous ne présentons jamais de fausses réalisations : cet espace est prêt à
                accueillir vos prochains projets ou de nouveaux clichés via l&rsquo;espace
                d&rsquo;administration.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenContact('PHOTOGRAPHIE SPORTIVE')}
                className="px-5 py-3 bg-[#FF5A1F] hover:bg-[#e54911] text-white text-xs font-bold tracking-[0.14em] uppercase transition-colors whitespace-nowrap cursor-pointer"
              >
                Planifier un reportage
              </button>
              <button
                type="button"
                onClick={() => onSelectCategory('TOUT')}
                className="px-5 py-3 border border-white/20 hover:border-white text-white text-xs font-bold tracking-[0.14em] uppercase transition-colors whitespace-nowrap cursor-pointer"
              >
                Voir tout le portfolio
              </button>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-2 px-4 py-3 text-xs font-mono uppercase tracking-[0.12em] text-neutral-400 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-[#FF5A1F]" aria-hidden="true" />
                <span>Ajouter via Admin</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
