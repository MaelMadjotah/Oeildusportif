import { useEffect } from 'react';
import { ArrowLeft, Calendar, Film, MapPin, Maximize2, X } from 'lucide-react';
import type { PortfolioPhoto, PortfolioProject, VideoItem } from '../types/cms';
import { parseVideoEmbed } from '../utils/cmsLogic';
import { SafeImage } from './SafeImage';

interface ProjectDetailModalProps {
  project: PortfolioProject;
  photos: PortfolioPhoto[];
  videos: VideoItem[];
  onClose: () => void;
  onOpenLightbox: (photo: PortfolioPhoto, list: PortfolioPhoto[]) => void;
  onContactForProject: (serviceTitle?: string) => void;
}

export function ProjectDetailModal({
  project,
  photos,
  videos,
  onClose,
  onOpenLightbox,
  onContactForProject,
}: ProjectDetailModalProps) {
  const projectPhotos = photos.filter(
    (p) => p.projectId === project.id || project.photoIds.includes(p.id),
  );
  const projectVideos = videos.filter((v) => project.videoIds.includes(v.id));

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      className="fixed inset-0 z-50 bg-[#080808] overflow-y-auto"
    >
      {/* Sticky Project Header */}
      <div className="sticky top-0 z-20 bg-[#080808]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-neutral-300 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />
            <span>Retour au portfolio</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la page projet"
            className="inline-flex items-center justify-center w-10 h-10 text-neutral-300 hover:text-white border border-white/15 hover:border-white/40 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Editorial Project Body */}
      <article className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <header className="pb-10 border-b border-white/10">
          <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#FF5A1F]">
            {project.category} · Fiche projet
          </p>
          <h2
            id="project-detail-title"
            className="mt-3 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-white leading-[0.95]"
          >
            {project.title}
          </h2>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono uppercase tracking-[0.14em] text-neutral-400">
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-[#FF5A1F]" aria-hidden="true" />
              <span>{project.date || 'Date non renseignée'}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#FF5A1F]" aria-hidden="true" />
              <span>{project.location || 'Terrain / Compétition'}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {String(projectPhotos.length).padStart(2, '0')} photographie
              {projectPhotos.length > 1 ? 's' : ''}
            </span>
          </div>

          <p className="mt-7 max-w-3xl text-base sm:text-lg text-neutral-300 leading-relaxed">
            {project.description}
          </p>
        </header>

        {/* Project Photo Gallery */}
        <section aria-label="Galerie du projet" className="mt-12">
          <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-400 mb-6">
            Galerie photographique
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projectPhotos.map((photo) => (
              <figure key={photo.id} className="group">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(photo, projectPhotos)}
                  aria-label={`Agrandir ${photo.title}`}
                  className="relative block w-full overflow-hidden bg-[#121212] border border-white/10 cursor-pointer"
                >
                  <SafeImage
                    src={photo.url}
                    alt={photo.alt}
                    width={1400}
                    quality="auto:best"
                    className="w-full max-h-[640px] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    style={{ objectPosition: photo.objectPosition || '50% 40%' }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 w-10 h-10 bg-[#080808]/80 border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>
                <figcaption className="mt-3">
                  <p className="font-display text-xl font-bold uppercase text-white">
                    {photo.title}
                  </p>
                  <p className="mt-1 text-sm text-neutral-400">{photo.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Associated Videos Section */}
        <section aria-label="Vidéos associées" className="mt-16 pt-12 border-t border-white/10">
          <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-400 mb-6">
            Vidéos associées
          </h3>
          {projectVideos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projectVideos.map((vid) => {
                const parsed = parseVideoEmbed(vid.embedUrl);
                return (
                  <div key={vid.id} className="bg-[#121212] border border-white/10 p-4">
                    <div className="aspect-video bg-black overflow-hidden">
                      {parsed.kind === 'direct' ? (
                        <video
                          controls
                          preload="metadata"
                          src={parsed.embedUrl}
                          className="w-full h-full object-contain"
                        />
                      ) : parsed.kind !== 'invalid' ? (
                        <iframe
                          src={parsed.embedUrl}
                          title={vid.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full border-0"
                        />
                      ) : null}
                    </div>
                    <p className="mt-3 font-display text-xl font-bold uppercase text-white">
                      {vid.title}
                    </p>
                    <p className="mt-1 text-sm text-neutral-400">{vid.description}</p>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="border border-white/10 bg-[#111111] p-6 flex items-center gap-4 text-sm text-neutral-400">
              <Film className="w-5 h-5 text-[#FF5A1F] shrink-0" aria-hidden="true" />
              <p>
                Aucune vidéo n&rsquo;est encore associée à cette série. Les futures
                captations ou highlights pourront y être reliés depuis l&rsquo;espace
                d&rsquo;administration.
              </p>
            </div>
          )}
        </section>

        {/* CTA Footer */}
        <div className="mt-16 pt-10 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
              Un projet photographique ou audiovisuel similaire ?
            </p>
            <p className="mt-1 text-sm text-neutral-400">
              Discutons de votre calendrier, de votre discipline et de vos objectifs visuels.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onContactForProject('PHOTOGRAPHIE SPORTIVE');
            }}
            className="px-6 py-3.5 bg-[#FF5A1F] hover:bg-[#e54911] text-white text-xs font-bold tracking-[0.16em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Parlons de votre projet
          </button>
        </div>
      </article>
    </div>
  );
}
