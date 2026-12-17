import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Film,
  Play,
  Plus,
  Smartphone,
  Tv,
  X,
} from 'lucide-react';
import type { VideoItem } from '../types/cms';
import { VIDEOGRAPHY_OFFERINGS } from '../data/defaultCms';
import {
  getCloudinaryVideoPoster,
  parseVideoEmbed,
} from '../utils/cmsLogic';
import { useReveal } from '../hooks/useReveal';
import { SafeImage } from './SafeImage';

interface VideographySectionProps {
  videos: VideoItem[];
  onContactVideo: () => void;
  onOpenAdminVideos: () => void;
}

interface VideoPreviewCardProps {
  video: VideoItem;
  indexLabel: string;
  featured?: boolean;
  onPlay: (video: VideoItem) => void;
}

function VideoPreviewCard({
  video,
  indexLabel,
  featured = false,
  onPlay,
}: VideoPreviewCardProps) {
  const [hovering, setHovering] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const parsed = parseVideoEmbed(video.embedUrl);
  const isVertical = video.format === 'vertical';
  const posterUrl =
    video.thumbnailUrl || getCloudinaryVideoPoster(video.embedUrl, featured ? 1280 : 960);

  const handleMouseEnter = () => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    setHovering(true);
    if (videoRef.current && parsed.kind === 'direct') {
      videoRef.current.currentTime = 0;
      const playPromise = videoRef.current.play();
      if (playPromise) {
        playPromise.catch(() => {
          // Autoplay preview blocked by browser policy; keep poster visible
        });
      }
    }
  };

  const handleMouseLeave = () => {
    setHovering(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  if (featured && !isVertical) {
    return (
      <article
        className="group grid grid-cols-1 lg:grid-cols-12 bg-[#080808] border border-white/10 hover:border-white/25 transition-colors duration-300 overflow-hidden"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <button
          type="button"
          onClick={() => onPlay(video)}
          aria-label={`Lire la vidéo ${video.title}`}
          className="relative lg:col-span-8 aspect-video w-full overflow-hidden bg-black text-left cursor-pointer"
        >
          {posterUrl ? (
            <SafeImage
              src={posterUrl}
              alt={`Aperçu vidéo — ${video.title}`}
              width={1280}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#0d0d0d]">
              <Film className="w-10 h-10 text-neutral-600" aria-hidden="true" />
            </div>
          )}

          {parsed.kind === 'direct' && (
            <video
              ref={videoRef}
              src={parsed.embedUrl}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 pointer-events-none ${
                hovering ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-[#080808]/15 to-transparent"
          />

          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center"
          >
            <span className="w-16 h-16 sm:w-20 sm:h-20 bg-[#FF5A1F] group-hover:bg-[#e54911] text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <Play className="w-7 h-7 fill-current ml-0.5" />
            </span>
          </span>

          <div className="absolute top-4 left-5 flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-white bg-[#080808]/80 px-2.5 py-1">
            <span className="text-[#FF5A1F] tabular-nums">{indexLabel}</span>
            <span aria-hidden="true">·</span>
            <span>16:9</span>
          </div>
        </button>

        <div className="lg:col-span-4 p-7 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-white/10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF5A1F]">
              {video.category}
            </p>
            <h3 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-wide text-white leading-[0.98]">
              {video.title}
            </h3>
            <p className="mt-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
              {video.description}
            </p>
          </div>

          <div className="pt-5 border-t border-white/10 flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400">
              Réalisation originale{video.duration ? ` · ${video.duration}` : ''}
            </span>
            <button
              type="button"
              onClick={() => onPlay(video)}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-white hover:text-[#FF5A1F] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Lire la vidéo</span>
              <Play className="w-3.5 h-3.5 fill-current text-[#FF5A1F]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className="group flex flex-col"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        type="button"
        onClick={() => onPlay(video)}
        aria-label={`Lire la vidéo ${video.title}`}
        className={`relative block w-full overflow-hidden bg-black border border-white/10 group-hover:border-white/30 transition-colors text-left cursor-pointer ${
          isVertical ? 'aspect-[9/16] max-h-[540px]' : 'aspect-video'
        }`}
      >
        {posterUrl ? (
          <SafeImage
            src={posterUrl}
            alt={`Aperçu vidéo — ${video.title}`}
            width={isVertical ? 800 : 1000}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-[#0d0d0d] p-6">
            <Film className="w-9 h-9 text-neutral-600 mb-3" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-400">
              {isVertical ? 'Format Vertical 9:16' : 'Format Cinéma 16:9'}
            </span>
          </div>
        )}

        {parsed.kind === 'direct' && (
          <video
            ref={videoRef}
            src={parsed.embedUrl}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 pointer-events-none ${
              hovering ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-[#080808]/15 to-transparent"
        />

        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="w-14 h-14 bg-[#FF5A1F] group-hover:bg-[#e54911] text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </span>
        </span>

        <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em]">
          <span className="text-[#FF5A1F] tabular-nums bg-[#080808]/80 px-2 py-0.5">
            {indexLabel}
          </span>
          <span className="text-neutral-200 bg-[#080808]/80 px-2 py-0.5">
            {isVertical ? '9:16' : '16:9'}
            {video.duration ? ` · ${video.duration}` : ''}
          </span>
        </div>
      </button>

      <div className="mt-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400">
          {video.category}
        </p>
        <h3 className="mt-1.5 font-display text-2xl font-bold uppercase tracking-wide text-white leading-tight">
          {video.title}
        </h3>
        <p className="mt-1.5 text-sm text-neutral-400 leading-relaxed line-clamp-2">
          {video.description}
        </p>
      </div>
    </article>
  );
}

export function VideographySection({
  videos,
  onContactVideo,
  onOpenAdminVideos,
}: VideographySectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [formatFilter, setFormatFilter] = useState<'all' | 'horizontal' | 'vertical'>('all');
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);

  const horizontalVideos = videos.filter((v) => v.format === 'horizontal');
  const verticalVideos = videos.filter((v) => v.format === 'vertical');
  const visibleVideos =
    formatFilter === 'all'
      ? [...horizontalVideos, ...verticalVideos]
      : formatFilter === 'horizontal'
        ? horizontalVideos
        : verticalVideos;

  const activeVideo =
    activeVideoIndex !== null ? visibleVideos[activeVideoIndex] ?? null : null;

  useEffect(() => {
    if (activeVideoIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveVideoIndex(null);
      } else if (e.key === 'ArrowRight' && visibleVideos.length > 1) {
        setActiveVideoIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleVideos.length,
        );
      } else if (e.key === 'ArrowLeft' && visibleVideos.length > 1) {
        setActiveVideoIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleVideos.length) % visibleVideos.length,
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeVideoIndex, visibleVideos.length]);

  const handleOpenVideo = (video: VideoItem) => {
    const idx = visibleVideos.findIndex((v) => v.id === video.id);
    setActiveVideoIndex(idx >= 0 ? idx : 0);
  };

  return (
    <section
      id="videographie"
      ref={ref}
      aria-labelledby="videographie-heading"
      className={`reveal-section ${
        isVisible ? 'reveal-visible' : 'reveal-hidden'
      } relative bg-[#111111] py-24 lg:py-32 border-t border-white/10`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Cinema Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-xs text-[#FF5A1F] tabular-nums tracking-[0.18em]">
                02
              </span>
              <span className="w-8 h-[1px] bg-white/25" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-neutral-400">
                VIDÉOGRAPHIE &amp; PRODUCTION AUDIOVISUELLE
              </span>
            </div>
            <h2
              id="videographie-heading"
              className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[0.95]"
            >
              LE SPORT EN MOUVEMENT
            </h2>
          </div>

          <div className="max-w-md lg:text-right">
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              De la captation terrain en format cinéma 16:9 aux contenus verticaux 9:16
              taillés pour Instagram et TikTok : raconter l&rsquo;intensité sportive par
              le rythme, le son et le mouvement.
            </p>
            <p className="mt-2 font-mono text-xs text-neutral-400 tabular-nums">
              {String(visibleVideos.length).padStart(2, '0')} vidéo
              {visibleVideos.length > 1 ? 's' : ''} disponible
              {visibleVideos.length > 1 ? 's' : ''} · Survolez pour prévisualiser
            </p>
          </div>
        </div>

        {/* Format Filter Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filtrer par format vidéo"
            className="inline-flex items-center gap-1.5 bg-[#080808] p-1 border border-white/10"
          >
            {[
              { id: 'all', label: `Tous formats (${String(videos.length).padStart(2, '0')})` },
              {
                id: 'horizontal',
                label: `Horizontal · 16:9 (${String(horizontalVideos.length).padStart(2, '0')})`,
              },
              {
                id: 'vertical',
                label: `Vertical · 9:16 (${String(verticalVideos.length).padStart(2, '0')})`,
              },
            ].map((tab) => {
              const active = formatFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveVideoIndex(null);
                    setFormatFilter(tab.id as 'all' | 'horizontal' | 'vertical');
                  }}
                  className={`px-3.5 py-2 text-xs font-mono uppercase tracking-[0.12em] transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                    active
                      ? 'bg-[#FF5A1F] text-white'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenAdminVideos}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-neutral-400 hover:text-[#FF5A1F] transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#FF5A1F]" aria-hidden="true" />
            <span>Intégrer une vidéo</span>
          </button>
        </div>

        {/* Immersive Cinema Video Gallery */}
        {visibleVideos.length > 0 ? (
          <div data-testid="video-gallery" className="mt-10 space-y-14">
            {/* Horizontal 16:9 Cinema Block */}
            {(formatFilter === 'all' || formatFilter === 'horizontal') &&
              horizontalVideos.length > 0 && (
                <div className="space-y-8">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.16em] text-neutral-300">
                      <Tv className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />
                      <span>Formats horizontaux · 16:9</span>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 tabular-nums">
                      {String(horizontalVideos.length).padStart(2, '0')} captation
                      {horizontalVideos.length > 1 ? 's' : ''}
                    </span>
                  </div>

                  {/* Featured Lead Horizontal Cinema Card */}
                  <VideoPreviewCard
                    video={horizontalVideos[0]}
                    indexLabel="01"
                    featured
                    onPlay={handleOpenVideo}
                  />

                  {/* Remaining Horizontal 16:9 Cards */}
                  {horizontalVideos.length > 1 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {horizontalVideos.slice(1).map((vid, idx) => (
                        <VideoPreviewCard
                          key={vid.id}
                          video={vid}
                          indexLabel={String(idx + 2).padStart(2, '0')}
                          onPlay={handleOpenVideo}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

            {/* Vertical 9:16 Reels / TikTok Block */}
            {(formatFilter === 'all' || formatFilter === 'vertical') &&
              verticalVideos.length > 0 && (
                <div className="space-y-8">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.16em] text-neutral-300">
                      <Smartphone className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />
                      <span>Formats verticaux · 9:16 Instagram &amp; TikTok</span>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 tabular-nums">
                      {String(verticalVideos.length).padStart(2, '0')} reel
                      {verticalVideos.length > 1 ? 's' : ''}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
                    {verticalVideos.map((vid, idx) => (
                      <VideoPreviewCard
                        key={vid.id}
                        video={vid}
                        indexLabel={String(
                          (formatFilter === 'all' ? horizontalVideos.length : 0) + idx + 1,
                        ).padStart(2, '0')}
                        onPlay={handleOpenVideo}
                      />
                    ))}

                    {/* Clean scalable studio slot for future vertical reels */}
                    <div className="bg-[#080808] border border-white/10 p-6 flex flex-col justify-between aspect-[9/16] max-h-[540px]">
                      <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500">
                        <span>Format 9:16</span>
                        <span className="text-[#FF5A1F]">À venir</span>
                      </div>

                      <div className="my-auto text-center px-3">
                        <Film
                          className="w-8 h-8 text-[#FF5A1F] mx-auto mb-4 opacity-85"
                          aria-hidden="true"
                        />
                        <h3 className="font-display text-2xl font-bold uppercase text-white">
                          Prochaines productions verticales
                        </h3>
                        <p className="mt-2.5 text-sm text-neutral-400 leading-relaxed">
                          Cet emplacement évolue au fil des nouveaux tournages Reels et
                          TikTok.
                        </p>
                      </div>

                      <div className="flex flex-col gap-2.5">
                        <button
                          type="button"
                          onClick={onContactVideo}
                          className="w-full py-2.5 bg-[#FF5A1F] hover:bg-[#e54911] text-white text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                        >
                          Commander un Reel
                        </button>
                        <button
                          type="button"
                          onClick={onOpenAdminVideos}
                          className="w-full py-2.5 border border-white/15 hover:border-white text-neutral-300 hover:text-white text-xs font-mono uppercase tracking-[0.12em] transition-colors cursor-pointer"
                        >
                          + Ajouter via Admin
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
          </div>
        ) : (
          /* Fallback when a filtered format has 0 videos */
          <div
            data-testid="video-slots-empty"
            className="mt-10 bg-[#080808] border border-white/10 p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF5A1F]">
                Emplacement évolutif
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold uppercase text-white">
                Aucune vidéo publiée dans ce format
              </h3>
              <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                Ajoutez vos prochaines productions vidéo depuis l&rsquo;espace
                d&rsquo;administration ou contactez L&rsquo;ŒIL DU SPORT pour un tournage
                sur mesure.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenAdminVideos}
                className="px-5 py-3 border border-white/20 hover:border-white text-white text-xs font-mono uppercase tracking-[0.14em] cursor-pointer"
              >
                Publier une vidéo
              </button>
              <button
                type="button"
                onClick={onContactVideo}
                className="px-5 py-3 bg-[#FF5A1F] hover:bg-[#e54911] text-white text-xs font-bold uppercase tracking-[0.14em] cursor-pointer"
              >
                Produire un film
              </button>
            </div>
          </div>
        )}

        {/* 8 Audiovisual Offerings Editorial Matrix */}
        <div className="mt-16 pt-14 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF5A1F]">
                EXPERTISES AUDIOVISUELLES
              </p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold uppercase text-white">
                Formats &amp; productions vidéo
              </h3>
            </div>
            <button
              type="button"
              onClick={onContactVideo}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-white hover:text-[#FF5A1F] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>Discuter d&rsquo;un tournage</span>
              <ArrowUpRight className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/10">
            {VIDEOGRAPHY_OFFERINGS.map((item) => (
              <div
                key={item.number}
                className="p-6 sm:p-7 border-r border-b border-white/10 bg-[#111111] hover:bg-[#171717] transition-colors duration-200 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs text-[#FF5A1F] tabular-nums">
                    {item.number}
                  </span>
                  <h4 className="mt-3 font-display text-2xl font-bold uppercase tracking-wide text-white leading-tight">
                    {item.title}
                  </h4>
                  <p className="mt-2.5 text-sm text-neutral-400 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Integrated Cinema Video Player Modal */}
      {activeVideo &&
        activeVideoIndex !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Lecteur vidéo — ${activeVideo.title}`}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setActiveVideoIndex(null);
              }
            }}
            className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <div
              className={`w-full max-h-[92vh] flex flex-col bg-[#111111] border border-white/15 overflow-hidden shadow-2xl ${
                activeVideo.format === 'vertical' ? 'max-w-md' : 'max-w-5xl'
              }`}
            >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF5A1F] tabular-nums">
                  {String(activeVideoIndex + 1).padStart(2, '0')} /{' '}
                  {String(visibleVideos.length).padStart(2, '0')} ·{' '}
                  {activeVideo.format === 'vertical' ? '9:16' : '16:9'} ·{' '}
                  {activeVideo.category}
                </p>
                <h3 className="font-display text-2xl font-bold uppercase text-white truncate">
                  {activeVideo.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {visibleVideos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveVideoIndex(
                          (activeVideoIndex - 1 + visibleVideos.length) %
                            visibleVideos.length,
                        )
                      }
                      aria-label="Vidéo précédente"
                      className="w-10 h-10 border border-white/15 hover:border-[#FF5A1F] text-white flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveVideoIndex((activeVideoIndex + 1) % visibleVideos.length)
                      }
                      aria-label="Vidéo suivante"
                      className="w-10 h-10 border border-white/15 hover:border-[#FF5A1F] text-white flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setActiveVideoIndex(null)}
                  aria-label="Fermer le lecteur vidéo"
                  className="w-10 h-10 border border-white/15 hover:border-white text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              className={`bg-black ${
                activeVideo.format === 'vertical'
                  ? 'aspect-[9/16] max-h-[70vh] mx-auto'
                  : 'aspect-video'
              }`}
            >
              {(() => {
                const parsed = parseVideoEmbed(activeVideo.embedUrl);
                if (parsed.kind === 'direct') {
                  return (
                    <video
                      key={activeVideo.id}
                      controls
                      autoPlay
                      playsInline
                      poster={
                        activeVideo.thumbnailUrl ||
                        getCloudinaryVideoPoster(activeVideo.embedUrl, 1200)
                      }
                      src={parsed.embedUrl}
                      className="w-full h-full object-contain"
                    />
                  );
                }
                if (parsed.kind === 'youtube' || parsed.kind === 'vimeo') {
                  return (
                    <iframe
                      key={activeVideo.id}
                      src={parsed.embedUrl}
                      title={activeVideo.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  );
                }
                return (
                  <div className="w-full h-full flex items-center justify-center p-8 text-center text-sm text-neutral-400">
                    Lien vidéo non pris en charge. Utilisez un lien YouTube, Vimeo,
                    Cloudinary ou MP4/WebM direct.
                  </div>
                );
              })()}
            </div>

            {activeVideo.description && (
              <div className="px-5 py-4 border-t border-white/10 text-sm text-neutral-300 shrink-0">
                {activeVideo.description}
              </div>
            )}
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
