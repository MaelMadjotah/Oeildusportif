import { useEffect, useState } from 'react';
import {
  Camera,
  Download,
  Film,
  FolderPlus,
  Handshake,
  Layers,
  Plus,
  RotateCcw,
  Settings,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type {
  CmsState,
  PartnerItem,
  PhotoOrientation,
  PortfolioPhoto,
  PortfolioProject,
  ServiceItem,
  VideoItem,
  VideoOrientation,
} from '../types/cms';
import { createSlug, parseVideoEmbed, sanitizeCmsState } from '../utils/cmsLogic';
import { DEFAULT_CMS_STATE } from '../data/defaultCms';

export type AdminTab =
  | 'photos'
  | 'videos'
  | 'categories'
  | 'services'
  | 'partners'
  | 'settings';

interface AdminCmsModalProps {
  cms: CmsState;
  initialTab?: AdminTab;
  onUpdateCms: (next: CmsState) => void;
  onClose: () => void;
}

export function AdminCmsModal({
  cms,
  initialTab = 'photos',
  onUpdateCms,
  onClose,
}: AdminCmsModalProps) {
  const [tab, setTab] = useState<AdminTab>(initialTab);
  const [feedback, setFeedback] = useState<string | null>(null);

  // New Photo form state
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoCategory, setPhotoCategory] = useState(cms.categories[0] || 'FOOTBALL');
  const [photoOrientation, setPhotoOrientation] = useState<PhotoOrientation>('portrait');
  const [photoCaption, setPhotoCaption] = useState('');
  const [photoDate, setPhotoDate] = useState('');
  const [photoLocation, setPhotoLocation] = useState('');
  const [photoProjectId, setPhotoProjectId] = useState('new');

  // New Video form state
  const [videoTitle, setVideoTitle] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [videoCategory, setVideoCategory] = useState('Highlights sportifs');
  const [videoFormat, setVideoFormat] = useState<VideoOrientation>('horizontal');
  const [videoThumb, setVideoThumb] = useState('');
  const [videoDuration, setVideoDuration] = useState('');
  const [videoDesc, setVideoDesc] = useState('');

  // New Category state
  const [newCategory, setNewCategory] = useState('');

  // New Partner state
  const [partnerName, setPartnerName] = useState('');
  const [partnerLogo, setPartnerLogo] = useState('');
  const [partnerWebsite, setPartnerWebsite] = useState('');
  const [partnerCategory, setPartnerCategory] = useState('Club sportif');

  // Settings local draft
  const [settingsDraft, setSettingsDraft] = useState(cms.settings);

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

  const flash = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 4000);
  };

  const handleAddPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoTitle.trim() || !photoUrl.trim()) {
      flash('Veuillez renseigner un titre et une URL d’image valide.');
      return;
    }

    const newPhotoId = `photo-${Date.now()}`;
    let targetProjectId = photoProjectId;
    let nextProjects = [...cms.projects];

    if (photoProjectId === 'new') {
      const newProjId = `proj-${Date.now()}`;
      targetProjectId = newProjId;
      const createdProject: PortfolioProject = {
        id: newProjId,
        slug: createSlug(photoTitle),
        title: photoTitle.trim(),
        category: photoCategory,
        date: photoDate.trim() || undefined,
        location: photoLocation.trim() || undefined,
        description:
          photoCaption.trim() ||
          'Réalisation photographique sportive signée L’ŒIL DU SPORT.',
        coverPhotoId: newPhotoId,
        photoIds: [newPhotoId],
        videoIds: [],
      };
      nextProjects = [...nextProjects, createdProject];
    } else {
      nextProjects = nextProjects.map((proj) =>
        proj.id === targetProjectId
          ? { ...proj, photoIds: [...proj.photoIds, newPhotoId] }
          : proj,
      );
    }

    const newPhoto: PortfolioPhoto = {
      id: newPhotoId,
      projectId: targetProjectId,
      title: photoTitle.trim(),
      category: photoCategory,
      url: photoUrl.trim(),
      alt: `Photographie sportive L’ŒIL DU SPORT — ${photoTitle.trim()}`,
      caption: photoCaption.trim() || 'Photographie sportive originale L’ŒIL DU SPORT.',
      orientation: photoOrientation,
      date: photoDate.trim() || undefined,
      location: photoLocation.trim() || undefined,
      isOriginalWork: true,
    };

    onUpdateCms({
      ...cms,
      photos: [...cms.photos, newPhoto],
      projects: nextProjects,
    });

    setPhotoTitle('');
    setPhotoUrl('');
    setPhotoCaption('');
    setPhotoDate('');
    setPhotoLocation('');
    flash('Photographie ajoutée au portfolio.');
  };

  const handleDeletePhoto = (photoId: string) => {
    if (cms.photos.length <= 1) {
      flash('Le portfolio doit conserver au moins une photographie.');
      return;
    }
    const nextPhotos = cms.photos.filter((p) => p.id !== photoId);
    const nextProjects = cms.projects
      .map((proj) => ({
        ...proj,
        photoIds: proj.photoIds.filter((id) => id !== photoId),
      }))
      .filter((proj) => proj.photoIds.length > 0);
    onUpdateCms({ ...cms, photos: nextPhotos, projects: nextProjects });
    flash('Photographie supprimée.');
  };

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseVideoEmbed(videoUrl);
    if (!videoTitle.trim() || parsed.kind === 'invalid') {
      flash(
        'Veuillez saisir un titre et un lien YouTube, Vimeo ou MP4/WebM valide.',
      );
      return;
    }

    const newVideo: VideoItem = {
      id: `video-${Date.now()}`,
      title: videoTitle.trim(),
      category: videoCategory,
      format: videoFormat,
      embedUrl: videoUrl.trim(),
      thumbnailUrl: videoThumb.trim() || undefined,
      duration: videoDuration.trim() || undefined,
      description: videoDesc.trim() || 'Production audiovisuelle sportive L’ŒIL DU SPORT.',
    };

    onUpdateCms({ ...cms, videos: [newVideo, ...cms.videos] });
    setVideoTitle('');
    setVideoUrl('');
    setVideoThumb('');
    setVideoDuration('');
    setVideoDesc('');
    flash('Vidéo ajoutée à la galerie Vidéographie.');
  };

  const handleDeleteVideo = (id: string) => {
    onUpdateCms({ ...cms, videos: cms.videos.filter((v) => v.id !== id) });
    flash('Vidéo supprimée.');
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const upper = newCategory.trim().toUpperCase();
    if (!upper || cms.categories.includes(upper)) {
      flash('Catégorie vide ou déjà existante.');
      return;
    }
    onUpdateCms({ ...cms, categories: [...cms.categories, upper] });
    setNewCategory('');
    flash(`Catégorie « ${upper} » ajoutée.`);
  };

  const handleDeleteCategory = (cat: string) => {
    if (cms.categories.length <= 1) return;
    onUpdateCms({
      ...cms,
      categories: cms.categories.filter((c) => c !== cat),
    });
    flash(`Catégorie « ${cat} » retirée.`);
  };

  const handleUpdateService = (id: string, patch: Partial<ServiceItem>) => {
    onUpdateCms({
      ...cms,
      services: cms.services.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    });
  };

  const handleAddPartner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerName.trim()) {
      flash('Veuillez indiquer le nom du partenaire.');
      return;
    }
    const item: PartnerItem = {
      id: `partner-${Date.now()}`,
      name: partnerName.trim(),
      logoUrl: partnerLogo.trim() || undefined,
      websiteUrl: partnerWebsite.trim() || undefined,
      category: partnerCategory.trim() || undefined,
    };
    onUpdateCms({ ...cms, partners: [...cms.partners, item] });
    setPartnerName('');
    setPartnerLogo('');
    setPartnerWebsite('');
    flash(`Partenaire « ${item.name} » ajouté.`);
  };

  const handleDeletePartner = (id: string) => {
    onUpdateCms({
      ...cms,
      partners: cms.partners.filter((p) => p.id !== id),
    });
    flash('Partenaire supprimé.');
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCms({ ...cms, settings: settingsDraft });
    flash('Paramètres de contact et réseaux sociaux enregistrés.');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(cms, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'oeil-du-sport-cms.json';
    a.click();
    URL.revokeObjectURL(url);
    flash('Configuration CMS exportée en JSON.');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const next = sanitizeCmsState(parsed);
        onUpdateCms(next);
        setSettingsDraft(next.settings);
        flash('Configuration CMS importée avec succès.');
      } catch {
        flash('Fichier JSON invalide.');
      }
    };
    reader.readAsText(file);
  };

  const handleResetDefaults = () => {
    onUpdateCms(DEFAULT_CMS_STATE);
    setSettingsDraft(DEFAULT_CMS_STATE.settings);
    flash('Contenu par défaut restauré.');
  };

  const navTabs: { id: AdminTab; label: string; icon: typeof Camera }[] = [
    { id: 'photos', label: 'Photos & Projets', icon: Camera },
    { id: 'videos', label: 'Vidéos', icon: Film },
    { id: 'categories', label: 'Catégories', icon: Layers },
    { id: 'services', label: 'Prestations', icon: FolderPlus },
    { id: 'partners', label: 'Partenaires', icon: Handshake },
    { id: 'settings', label: 'Contact & Export', icon: Settings },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-cms-title"
      className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
    >
      <div className="w-full max-w-5xl max-h-[92vh] bg-[#0f0f0f] border border-white/15 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-[#080808] border-b border-white/10 flex items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF5A1F]">
              GESTION DE CONTENU · L&rsquo;ŒIL DU SPORT
            </p>
            <h2
              id="admin-cms-title"
              className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white"
            >
              Espace Administration
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer l'espace administration"
            className="w-10 h-10 border border-white/15 hover:border-white text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Sections d'administration"
          className="px-6 py-3 bg-[#141414] border-b border-white/10 flex items-center gap-2 overflow-x-auto"
        >
          {navTabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono uppercase tracking-[0.12em] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#FF5A1F] text-white'
                    : 'bg-[#080808] text-neutral-400 hover:text-white border border-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {feedback && (
          <div
            role="status"
            className="px-6 py-2.5 bg-[#FF5A1F]/15 border-b border-[#FF5A1F]/40 text-xs font-mono text-white"
          >
            {feedback}
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* TAB 1: PHOTOS & PROJETS */}
          {tab === 'photos' && (
            <div className="space-y-8">
              <form
                onSubmit={handleAddPhoto}
                className="bg-[#080808] border border-white/10 p-5 space-y-4"
              >
                <h3 className="font-display text-xl font-bold uppercase text-white">
                  Ajouter une photographie au portfolio
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="admin-photo-title"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      Titre de la photographie *
                    </label>
                    <input
                      id="admin-photo-title"
                      type="text"
                      required
                      value={photoTitle}
                      onChange={(e) => setPhotoTitle(e.target.value)}
                      placeholder="Ex. Sprint final en contre-attaque"
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="admin-photo-url"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      URL Cloudinary ou HTTPS de l&rsquo;image *
                    </label>
                    <input
                      id="admin-photo-url"
                      type="url"
                      required
                      value={photoUrl}
                      onChange={(e) => setPhotoUrl(e.target.value)}
                      placeholder="https://res.cloudinary.com/..."
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="admin-photo-category"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      Catégorie sportive
                    </label>
                    <select
                      id="admin-photo-category"
                      value={photoCategory}
                      onChange={(e) => setPhotoCategory(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    >
                      {cms.categories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="admin-photo-project"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      Projet associé
                    </label>
                    <select
                      id="admin-photo-project"
                      value={photoProjectId}
                      onChange={(e) => setPhotoProjectId(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    >
                      <option value="new">+ Créer une nouvelle fiche projet</option>
                      {cms.projects.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="admin-photo-orientation"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      Format / Proportions
                    </label>
                    <select
                      id="admin-photo-orientation"
                      value={photoOrientation}
                      onChange={(e) =>
                        setPhotoOrientation(e.target.value as PhotoOrientation)
                      }
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    >
                      <option value="portrait">Portrait (4:5 / 3:4)</option>
                      <option value="landscape">Paysage (16:10 / 4:3)</option>
                      <option value="square">Carré (1:1)</option>
                      <option value="tall">Vertical allongé</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="admin-photo-date"
                        className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                      >
                        Date (facultatif)
                      </label>
                      <input
                        id="admin-photo-date"
                        type="text"
                        value={photoDate}
                        onChange={(e) => setPhotoDate(e.target.value)}
                        placeholder="Ex. Mai 2026"
                        className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="admin-photo-location"
                        className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                      >
                        Lieu (facultatif)
                      </label>
                      <input
                        id="admin-photo-location"
                        type="text"
                        value={photoLocation}
                        onChange={(e) => setPhotoLocation(e.target.value)}
                        placeholder="Ex. Île-de-France"
                        className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="admin-photo-caption"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      Description / Légende
                    </label>
                    <textarea
                      id="admin-photo-caption"
                      rows={2}
                      value={photoCaption}
                      onChange={(e) => setPhotoCaption(e.target.value)}
                      placeholder="Décrivez l'instant capturé..."
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FF5A1F] hover:bg-[#e54911] text-white text-xs font-bold uppercase tracking-[0.14em] cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Publier dans le portfolio</span>
                </button>
              </form>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-400 mb-3">
                  Photographies publiées ({cms.photos.length})
                </h3>
                <div className="divide-y divide-white/10 border border-white/10 bg-[#080808]">
                  {cms.photos.map((photo) => (
                    <div
                      key={photo.id}
                      className="p-4 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="font-display text-lg font-bold uppercase text-white truncate">
                          {photo.title}
                        </p>
                        <p className="font-mono text-[11px] uppercase text-neutral-400">
                          {photo.category}
                          {photo.isHero ? ' · Image bannière accueil' : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeletePhoto(photo.id)}
                        aria-label={`Supprimer ${photo.title}`}
                        className="p-2 text-neutral-400 hover:text-[#FF5A1F] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: VIDEOS */}
          {tab === 'videos' && (
            <div className="space-y-8">
              <form
                onSubmit={handleAddVideo}
                className="bg-[#080808] border border-white/10 p-5 space-y-4"
              >
                <h3 className="font-display text-xl font-bold uppercase text-white">
                  Intégrer une production vidéo (YouTube, Vimeo ou MP4)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="admin-video-title"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      Titre du projet vidéo *
                    </label>
                    <input
                      id="admin-video-title"
                      type="text"
                      required
                      value={videoTitle}
                      onChange={(e) => setVideoTitle(e.target.value)}
                      placeholder="Ex. Aftermovie Tournoi Régional"
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="admin-video-url"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      Lien YouTube, Vimeo ou MP4 *
                    </label>
                    <input
                      id="admin-video-url"
                      type="url"
                      required
                      value={videoUrl}
                      onChange={(e) => setVideoUrl(e.target.value)}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="admin-video-format"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      Format
                    </label>
                    <select
                      id="admin-video-format"
                      value={videoFormat}
                      onChange={(e) =>
                        setVideoFormat(e.target.value as VideoOrientation)
                      }
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    >
                      <option value="horizontal">Horizontal · 16:9</option>
                      <option value="vertical">Vertical · 9:16 (Reels / TikTok)</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="admin-video-category"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      Catégorie vidéo
                    </label>
                    <input
                      id="admin-video-category"
                      type="text"
                      value={videoCategory}
                      onChange={(e) => setVideoCategory(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="admin-video-thumb"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      URL miniature (facultatif)
                    </label>
                    <input
                      id="admin-video-thumb"
                      type="url"
                      value={videoThumb}
                      onChange={(e) => setVideoThumb(e.target.value)}
                      placeholder="https://res.cloudinary.com/..."
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="admin-video-duration"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      Durée (facultatif)
                    </label>
                    <input
                      id="admin-video-duration"
                      type="text"
                      value={videoDuration}
                      onChange={(e) => setVideoDuration(e.target.value)}
                      placeholder="Ex. 01:45"
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="admin-video-desc"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      Description
                    </label>
                    <textarea
                      id="admin-video-desc"
                      rows={2}
                      value={videoDesc}
                      onChange={(e) => setVideoDesc(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FF5A1F] hover:bg-[#e54911] text-white text-xs font-bold uppercase tracking-[0.14em] cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Publier la vidéo</span>
                </button>
              </form>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-400 mb-3">
                  Vidéos publiées ({cms.videos.length})
                </h3>
                {cms.videos.length === 0 ? (
                  <p className="text-sm text-neutral-500">
                    Aucune vidéo publiée pour le moment. Les emplacements dédiés 16:9 et
                    9:16 sont affichés proprement sur le site.
                  </p>
                ) : (
                  <div className="divide-y divide-white/10 border border-white/10 bg-[#080808]">
                    {cms.videos.map((v) => (
                      <div
                        key={v.id}
                        className="p-4 flex items-center justify-between gap-4"
                      >
                        <div>
                          <p className="font-display text-lg font-bold uppercase text-white">
                            {v.title}
                          </p>
                          <p className="font-mono text-[11px] uppercase text-neutral-400">
                            {v.category} · {v.format === 'vertical' ? '9:16' : '16:9'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteVideo(v.id)}
                          aria-label={`Supprimer la vidéo ${v.title}`}
                          className="p-2 text-neutral-400 hover:text-[#FF5A1F] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: CATEGORIES */}
          {tab === 'categories' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddCategory}
                className="bg-[#080808] border border-white/10 p-5 flex flex-col sm:flex-row gap-3"
              >
                <label htmlFor="admin-category-input" className="sr-only">
                  Nouvelle catégorie sportive
                </label>
                <input
                  id="admin-category-input"
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="Ex. BASKETBALL, ATHLÉTISME, BOXE..."
                  className="flex-1 px-4 py-2.5 bg-[#121212] border border-white/15 text-sm text-white uppercase"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#FF5A1F] hover:bg-[#e54911] text-white text-xs font-bold uppercase tracking-[0.14em] whitespace-nowrap cursor-pointer"
                >
                  Ajouter la catégorie
                </button>
              </form>

              <div className="divide-y divide-white/10 border border-white/10 bg-[#080808]">
                {cms.categories.map((cat) => (
                  <div
                    key={cat}
                    className="px-4 py-3 flex items-center justify-between"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-white">
                      {cat}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeleteCategory(cat)}
                      aria-label={`Supprimer la catégorie ${cat}`}
                      className="p-1.5 text-neutral-400 hover:text-[#FF5A1F] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SERVICES */}
          {tab === 'services' && (
            <div className="space-y-4">
              {cms.services.map((service) => (
                <div
                  key={service.id}
                  className="bg-[#080808] border border-white/10 p-5 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#FF5A1F]">
                      {service.number}
                    </span>
                    <input
                      type="text"
                      aria-label={`Titre prestation ${service.number}`}
                      value={service.title}
                      onChange={(e) =>
                        handleUpdateService(service.id, { title: e.target.value })
                      }
                      className="flex-1 px-3 py-2 bg-[#121212] border border-white/15 text-sm font-bold text-white uppercase"
                    />
                  </div>
                  <textarea
                    rows={2}
                    aria-label={`Description prestation ${service.number}`}
                    value={service.shortDescription}
                    onChange={(e) =>
                      handleUpdateService(service.id, {
                        shortDescription: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 bg-[#121212] border border-white/15 text-sm text-neutral-200"
                  />
                </div>
              ))}
            </div>
          )}

          {/* TAB 5: PARTNERS */}
          {tab === 'partners' && (
            <div className="space-y-8">
              <form
                onSubmit={handleAddPartner}
                className="bg-[#080808] border border-white/10 p-5 space-y-4"
              >
                <h3 className="font-display text-xl font-bold uppercase text-white">
                  Ajouter un partenaire réel
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="admin-partner-name"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      Nom du club, marque ou organisation *
                    </label>
                    <input
                      id="admin-partner-name"
                      type="text"
                      required
                      value={partnerName}
                      onChange={(e) => setPartnerName(e.target.value)}
                      placeholder="Ex. Club Sportif Officiel"
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="admin-partner-category"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      Type de partenaire
                    </label>
                    <input
                      id="admin-partner-category"
                      type="text"
                      value={partnerCategory}
                      onChange={(e) => setPartnerCategory(e.target.value)}
                      placeholder="Club sportif, Fédération..."
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="admin-partner-logo"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      URL du logo (facultatif)
                    </label>
                    <input
                      id="admin-partner-logo"
                      type="url"
                      value={partnerLogo}
                      onChange={(e) => setPartnerLogo(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="admin-partner-site"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      Site web (facultatif)
                    </label>
                    <input
                      id="admin-partner-site"
                      type="url"
                      value={partnerWebsite}
                      onChange={(e) => setPartnerWebsite(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FF5A1F] hover:bg-[#e54911] text-white text-xs font-bold uppercase tracking-[0.14em] cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Ajouter ce partenaire</span>
                </button>
              </form>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-400 mb-3">
                  Partenaires enregistrés ({cms.partners.length})
                </h3>
                {cms.partners.length === 0 ? (
                  <p className="text-sm text-neutral-500">
                    Aucun partenaire enregistré. Aucun faux logo n&rsquo;est affiché sur
                    le site.
                  </p>
                ) : (
                  <div className="divide-y divide-white/10 border border-white/10 bg-[#080808]">
                    {cms.partners.map((p) => (
                      <div
                        key={p.id}
                        className="p-4 flex items-center justify-between gap-4"
                      >
                        <div>
                          <p className="font-display text-lg font-bold uppercase text-white">
                            {p.name}
                          </p>
                          {p.category && (
                            <p className="font-mono text-[11px] uppercase text-neutral-400">
                              {p.category}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeletePartner(p.id)}
                          aria-label={`Supprimer le partenaire ${p.name}`}
                          className="p-2 text-neutral-400 hover:text-[#FF5A1F] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 6: SETTINGS & JSON BACKUP */}
          {tab === 'settings' && (
            <div className="space-y-8">
              <form
                onSubmit={handleSaveSettings}
                className="bg-[#080808] border border-white/10 p-5 space-y-4"
              >
                <h3 className="font-display text-xl font-bold uppercase text-white">
                  Configuration e-mail &amp; réseaux sociaux
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="settings-email"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      Adresse e-mail de réception
                    </label>
                    <input
                      id="settings-email"
                      type="email"
                      value={settingsDraft.contactEmail}
                      onChange={(e) =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          contactEmail: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="settings-formspree"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      Endpoint Formspree (facultatif)
                    </label>
                    <input
                      id="settings-formspree"
                      type="url"
                      value={settingsDraft.formspreeEndpoint}
                      onChange={(e) =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          formspreeEndpoint: e.target.value,
                        }))
                      }
                      placeholder="https://formspree.io/f/votre-id"
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="settings-instagram"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      Instagram
                    </label>
                    <input
                      id="settings-instagram"
                      type="url"
                      value={settingsDraft.socials.instagram}
                      onChange={(e) =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          socials: { ...prev.socials, instagram: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="settings-tiktok"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      TikTok
                    </label>
                    <input
                      id="settings-tiktok"
                      type="url"
                      value={settingsDraft.socials.tiktok}
                      onChange={(e) =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          socials: { ...prev.socials, tiktok: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="settings-youtube"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      YouTube
                    </label>
                    <input
                      id="settings-youtube"
                      type="url"
                      value={settingsDraft.socials.youtube}
                      onChange={(e) =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          socials: { ...prev.socials, youtube: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="settings-linkedin"
                      className="block font-mono text-[11px] uppercase text-neutral-400 mb-1.5"
                    >
                      LinkedIn
                    </label>
                    <input
                      id="settings-linkedin"
                      type="url"
                      value={settingsDraft.socials.linkedin}
                      onChange={(e) =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          socials: { ...prev.socials, linkedin: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2.5 bg-[#121212] border border-white/15 text-sm text-white"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#FF5A1F] hover:bg-[#e54911] text-white text-xs font-bold uppercase tracking-[0.14em] cursor-pointer"
                >
                  Enregistrer les paramètres
                </button>
              </form>

              <div className="bg-[#080808] border border-white/10 p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-bold uppercase text-white">
                    Sauvegarde &amp; portabilité JSON
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1">
                    Exportez ou importez l&rsquo;ensemble de votre catalogue sans toucher au
                    code.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-2 px-4 py-2 border border-white/20 hover:border-white text-xs font-mono uppercase text-white cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Exporter JSON</span>
                  </button>
                  <label className="inline-flex items-center gap-2 px-4 py-2 border border-white/20 hover:border-white text-xs font-mono uppercase text-white cursor-pointer">
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Importer JSON</span>
                    <input
                      type="file"
                      accept="application/json"
                      onChange={handleImportJson}
                      className="sr-only"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={handleResetDefaults}
                    className="inline-flex items-center gap-2 px-4 py-2 border border-white/15 hover:border-[#FF5A1F] text-xs font-mono uppercase text-neutral-300 hover:text-[#FF5A1F] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Réinitialiser</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
