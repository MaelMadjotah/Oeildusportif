import { useEffect, useState } from 'react';
import { ArrowUpRight, Film, Play, Plus, Smartphone, Tv, X } from 'lucide-react';
import type { VideoItem } from '../types/cms';
import { VIDEOGRAPHY_OFFERINGS } from '../data/defaultCms';
import { parseVideoEmbed } from '../utils/cmsLogic';
import { useReveal } from '../hooks/useReveal';
import { SafeImage } from './SafeImage';

interface VideographySectionProps {
  videos: VideoItem[];
  onContactVideo: () => void;
  onOpenAdminVideos: () => void;
}

export function VideographySection({
  videos,
  onContactVideo,
  onOpenAdminVideos,
}: VideographySectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [formatFilter, setFormatFilter] = useState<'all' | 'horizontal' | 'vertical'>('all');
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeVideo]);

  const filteredVideos = videos.filter((v) =>
    formatFilter === 'all' ? true : v.format === formatFilter,
  );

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
              { id: 'all', label: 'Tous formats' },
              { id: 'horizontal', label: 'Horizontal · 16:9' },
              { id: 'vertical', label: 'Vertical · 9:16' },
            ].map((tab) => {
              const active = formatFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() =>
                    setFormatFilter(tab.id as 'all' | 'horizontal' | 'vertical')
                  }
                  className={`px-3.5 py-2 text-xs font-mono uppercase tracking-[0.12em] transition-colors whitespace-nowrap cursor-pointer ${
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

        {/* Immersive Video Gallery (Real videos OR clean ready-to-publish studio frames, zero fake reels) */}
        {filteredVideos.length > 0 ? (
          <div
            data-testid="video-gallery"
            className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
          >
            {filteredVideos.map((video) => {
              const isVertical = video.format === 'vertical';
              return (
                <article
                  key={video.id}
                  className={`group ${
                    isVertical ? 'md:col-span-5 lg:col-span-4' : 'md:col-span-7 lg:col-span-8'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    aria-label={`Lire la vidéo ${video.title}`}
                    className={`relative block w-full overflow-hidden bg-[#080808] border border-white/10 text-left cursor-pointer ${
                      isVertical ? 'aspect-[9/16] max-h-[600px]' : 'aspect-video'
                    }`}
                  >
                    {video.thumbnailUrl ? (
                      <SafeImage
                        src={video.thumbnailUrl}
                        alt={video.title}
                        width={1200}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#0b0b0b] flex flex-col items-center justify-center p-6">
                        <Film
                          className="w-10 h-10 text-neutral-600 mb-3"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-400">
                          {isVertical ? 'Format Vertical 9:16' : 'Format Cinéma 16:9'}
                        </span>
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-[#080808]/20 to-transparent"
                    />

                    {/* Central Play Trigger */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span className="w-16 h-16 bg-[#FF5A1F] group-hover:bg-[#e54911] text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </span>
                    </span>

                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-neutral-300">
                      <span>{video.category}</span>
                      <span>
                        {video.format === 'vertical' ? '9:16' : '16:9'}
                        {video.duration ? ` · ${video.duration}` : ''}
                      </span>
                    </div>
                  </button>

                  <div className="mt-4">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                      {video.title}
                    </h3>
                    <p className="mt-1 text-sm text-neutral-400 leading-relaxed">
                      {video.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Clean Architectural Video Production Slots — Zero Fake Reels */
          <div
            data-testid="video-slots-empty"
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          >
            {/* Horizontal 16:9 Cinema Slot */}
            {(formatFilter === 'all' || formatFilter === 'horizontal') && (
              <div className="lg:col-span-8 bg-[#080808] border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
                <div className="relative aspect-video w-full border border-white/10 bg-[#0d0d0d] overflow-hidden flex flex-col items-center justify-center p-6 text-center">
                  {/* Minimal viewfinder corner reticles */}
                  <span
                    aria-hidden="true"
                    className="absolute top-4 left-4 w-5 h-5 border-t border-l border-[#FF5A1F]/70"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 w-5 h-5 border-t border-r border-[#FF5A1F]/70"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-4 left-4 w-5 h-5 border-b border-l border-[#FF5A1F]/70"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-4 right-4 w-5 h-5 border-b border-r border-[#FF5A1F]/70"
                  />

                  <Tv className="w-8 h-8 text-[#FF5A1F] mb-4" aria-hidden="true" />
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
                    FORMAT HORIZONTAL · 16:9
                  </p>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold uppercase text-white max-w-md">
                    Emplacement dédié aux aftermovies, highlights &amp; reportages
                  </h3>
                  <p className="mt-3 text-sm text-neutral-400 max-w-md leading-relaxed">
                    Les prochaines productions audiovisuelles L&rsquo;ŒIL DU SPORT
                    (YouTube, Vimeo ou fichiers HD) s&rsquo;intègrent directement ici avec
                    lecteur intégré.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-400">
                    Prêt pour intégration vidéo · Aucune fausse réalisation affichée
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={onOpenAdminVideos}
                      className="px-4 py-2.5 border border-white/20 hover:border-white text-white text-xs font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer"
                    >
                      Publier une vidéo
                    </button>
                    <button
                      type="button"
                      onClick={onContactVideo}
                      className="px-4 py-2.5 bg-[#FF5A1F] hover:bg-[#e54911] text-white text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                    >
                      Produire un film
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Vertical 9:16 Reels / TikTok Slot */}
            {(formatFilter === 'all' || formatFilter === 'vertical') && (
              <div className="lg:col-span-4 bg-[#080808] border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
                <div className="relative flex-1 min-h-[340px] border border-white/10 bg-[#0d0d0d] overflow-hidden flex flex-col items-center justify-center p-6 text-center">
                  <span
                    aria-hidden="true"
                    className="absolute top-4 left-4 w-4 h-4 border-t border-l border-white/30"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 w-4 h-4 border-t border-r border-white/30"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-white/30"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-white/30"
                  />

                  <Smartphone
                    className="w-7 h-7 text-[#FF5A1F] mb-4"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
                    FORMAT VERTICAL · 9:16
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold uppercase text-white">
                    Reels Instagram &amp; TikTok
                  </h3>
                  <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
                    Emplacement natif vertical pour vos futurs capsules matchday,
                    présentations d&rsquo;athlètes et formats courts dynamiques.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-neutral-500">
                    9:16 Natif
                  </span>
                  <button
                    type="button"
                    onClick={onContactVideo}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.14em] text-[#FF5A1F] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Demander ce format</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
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

      {/* Embedded Video Player Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Lecteur vidéo — ${activeVideo.title}`}
          className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            className={`w-full bg-[#111111] border border-white/15 overflow-hidden ${
              activeVideo.format === 'vertical' ? 'max-w-md' : 'max-w-5xl'
            }`}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF5A1F]">
                  {activeVideo.category} ·{' '}
                  {activeVideo.format === 'vertical' ? '9:16' : '16:9'}
                </p>
                <h3 className="font-display text-2xl font-bold uppercase text-white">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Fermer le lecteur vidéo"
                className="w-10 h-10 border border-white/15 hover:border-white text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div
              className={`bg-black ${
                activeVideo.format === 'vertical' ? 'aspect-[9/16] max-h-[70vh] mx-auto' : 'aspect-video'
              }`}
            >
              {(() => {
                const parsed = parseVideoEmbed(activeVideo.embedUrl);
                if (parsed.kind === 'direct') {
                  return (
                    <video
                      controls
                      autoPlay
                      src={parsed.embedUrl}
                      className="w-full h-full object-contain"
                    />
                  );
                }
                if (parsed.kind === 'youtube' || parsed.kind === 'vimeo') {
                  return (
                    <iframe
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
                    Lien vidéo non pris en charge. Utilisez un lien YouTube, Vimeo ou
                    MP4/WebM direct.
                  </div>
                );
              })()}
            </div>

            {activeVideo.description && (
              <div className="px-5 py-4 border-t border-white/10 text-sm text-neutral-300">
                {activeVideo.description}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
