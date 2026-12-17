import { useEffect } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PortfolioPhoto, PortfolioProject } from '../types/cms';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  photos: PortfolioPhoto[];
  currentIndex: number;
  projects: PortfolioProject[];
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
  onOpenProject: (project: PortfolioProject) => void;
}

export function LightboxModal({
  photos,
  currentIndex,
  projects,
  onClose,
  onChangeIndex,
  onOpenProject,
}: LightboxModalProps) {
  const photo = photos[currentIndex];
  const linkedProject = photo
    ? projects.find((p) => p.id === photo.projectId)
    : undefined;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && photos.length > 1) {
        onChangeIndex((currentIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft' && photos.length > 1) {
        onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [currentIndex, photos.length, onClose, onChangeIndex]);

  if (!photo) return null;

  const handlePrev = () => {
    onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    onChangeIndex((currentIndex + 1) % photos.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Visionneuse plein écran — ${photo.title}`}
      className="fixed inset-0 z-50 bg-[#080808]/96 backdrop-blur-md flex flex-col justify-between"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-white/10">
        <div className="flex items-center gap-3 font-mono text-xs tracking-[0.14em] uppercase text-neutral-300">
          <span className="text-[#FF5A1F] tabular-nums">
            {String(currentIndex + 1).padStart(2, '0')} /{' '}
            {String(photos.length).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span>{photo.category}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la visionneuse"
          className="inline-flex items-center gap-2 px-3 py-2 text-xs font-mono uppercase tracking-[0.14em] text-neutral-300 hover:text-white border border-white/15 hover:border-white/40 transition-colors cursor-pointer"
        >
          <span>Fermer</span>
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Main High-Resolution Frame */}
      <div className="relative flex-1 flex items-center justify-center px-4 sm:px-16 py-6 min-h-0">
        {photos.length > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Photographie précédente"
            className="absolute left-3 sm:left-6 z-10 w-11 h-11 bg-[#141414]/90 border border-white/20 hover:border-[#FF5A1F] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        <div className="relative max-w-5xl max-h-full flex items-center justify-center">
          <SafeImage
            src={photo.url}
            alt={photo.alt}
            width={1800}
            quality="auto:best"
            loading="eager"
            className="max-h-[70vh] max-w-full w-auto h-auto object-contain border border-white/10 bg-[#0d0d0d]"
          />
        </div>

        {photos.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Photographie suivante"
            className="absolute right-3 sm:right-6 z-10 w-11 h-11 bg-[#141414]/90 border border-white/20 hover:border-[#FF5A1F] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Bottom Caption & Project Action */}
      <div className="px-5 sm:px-8 py-5 border-t border-white/10 bg-[#0b0b0b]">
        <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
              {photo.title}
            </h3>
            <p className="mt-1 text-sm text-neutral-300 leading-relaxed">
              {photo.caption}
            </p>
            {(photo.date || photo.location) && (
              <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400">
                {[photo.date, photo.location].filter(Boolean).join(' · ')}
              </p>
            )}
          </div>

          {linkedProject && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenProject(linkedProject);
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#FF5A1F] hover:bg-[#e54911] text-white text-xs font-bold tracking-[0.14em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Voir la fiche projet</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
