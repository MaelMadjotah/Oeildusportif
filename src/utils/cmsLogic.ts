import type {
  CmsState,
  ContactFormPayload,
  ContactValidationErrors,
  PortfolioPhoto,
} from '../types/cms.ts';
import { DEFAULT_CMS_STATE } from '../data/defaultCms.ts';

export interface CloudinaryOptions {
  width?: number;
  quality?: 'auto' | 'auto:best' | 'auto:good';
  autoOrient?: boolean;
}

/**
 * Optimizes Cloudinary image URLs with WebP/AVIF (`f_auto`), automatic quality (`q_auto`),
 * EXIF orientation baking (`a_exif`), and responsive width (`w_...`).
 * Leaves non-Cloudinary URLs and local assets untouched.
 */
export function optimizeCloudinaryUrl(
  url: string,
  options: CloudinaryOptions = {},
): string {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  const marker = '/image/upload/';
  if (!trimmed.includes('res.cloudinary.com') || !trimmed.includes(marker)) {
    return trimmed;
  }

  const [prefix, rest] = trimmed.split(marker);
  if (!rest) return trimmed;

  // Avoid double-injecting transformations if already present before version segment
  const firstSegment = rest.split('/')[0] ?? '';
  if (firstSegment.includes('f_auto') || firstSegment.includes('q_auto')) {
    return trimmed;
  }

  const transforms: string[] = [
    'f_auto',
    `q_${options.quality ?? 'auto:good'}`,
  ];
  if (options.autoOrient !== false) {
    transforms.push('a_exif');
  }
  if (options.width && Number.isFinite(options.width) && options.width > 0) {
    transforms.push(`w_${Math.round(options.width)}`);
    transforms.push('c_limit');
  }

  return `${prefix}${marker}${transforms.join(',')}/${rest}`;
}

/**
 * Optimizes Cloudinary video URLs (.mov, .mp4, etc.) for universal browser playback
 * by transcoding to H.264 MP4 with automatic quality (`f_mp4,vc_h264,q_auto`).
 */
export function optimizeCloudinaryVideoUrl(url: string): string {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  const marker = '/video/upload/';
  if (!trimmed.includes('res.cloudinary.com') || !trimmed.includes(marker)) {
    return trimmed;
  }

  const [prefix, rest] = trimmed.split(marker);
  if (!rest) return trimmed;

  const normalizedRest = rest.replace(/\.(mov|mkv|avi|m4v)(\?.*)?$/i, '.mp4$2');
  const firstSegment = normalizedRest.split('/')[0] ?? '';
  if (firstSegment.includes('f_mp4') || firstSegment.includes('f_auto')) {
    return `${prefix}${marker}${normalizedRest}`;
  }

  return `${prefix}${marker}f_mp4,vc_h264,q_auto/${normalizedRest}`;
}

/**
 * Generates an optimized JPEG poster frame from a Cloudinary video URL.
 */
export function getCloudinaryVideoPoster(url: string, width = 960): string {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  const marker = '/video/upload/';
  if (!trimmed.includes('res.cloudinary.com') || !trimmed.includes(marker)) {
    return '';
  }

  const [prefix, rest] = trimmed.split(marker);
  if (!rest) return '';

  // Strip any existing transform segment before /v12345/ if present
  const versionIdx = rest.search(/(?:^|\/)v\d+\//);
  const cleanRest = versionIdx >= 0 ? rest.slice(versionIdx).replace(/^\//, '') : rest;
  const jpgRest = cleanRest.replace(/\.(mov|mp4|webm|m4v|mkv)(\?.*)?$/i, '.jpg');

  return `${prefix}${marker}so_1,f_jpg,q_auto,w_${Math.round(width)}/${jpgRest}`;
}

export interface ParsedVideoEmbed {
  kind: 'youtube' | 'vimeo' | 'direct' | 'invalid';
  embedUrl: string;
}

/**
 * Safely parses YouTube, Vimeo, or direct MP4/WebM/MOV/Cloudinary video URLs.
 * Rejects javascript:, data:, or malformed URLs.
 */
export function parseVideoEmbed(rawUrl: string): ParsedVideoEmbed {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return { kind: 'invalid', embedUrl: '' };
  }
  const trimmed = rawUrl.trim();
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { kind: 'invalid', embedUrl: '' };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { kind: 'invalid', embedUrl: '' };
  }

  const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

  if (host === 'youtube.com' || host === 'm.youtube.com') {
    const watchId = parsed.searchParams.get('v');
    const pathParts = parsed.pathname.split('/').filter(Boolean);
    const shortOrEmbedId =
      pathParts[0] === 'shorts' || pathParts[0] === 'embed' ? pathParts[1] : null;
    const videoId = watchId || shortOrEmbedId;
    if (videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
      return {
        kind: 'youtube',
        embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`,
      };
    }
    return { kind: 'invalid', embedUrl: '' };
  }

  if (host === 'youtu.be') {
    const videoId = parsed.pathname.split('/').filter(Boolean)[0];
    if (videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
      return {
        kind: 'youtube',
        embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`,
      };
    }
    return { kind: 'invalid', embedUrl: '' };
  }

  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const parts = parsed.pathname.split('/').filter(Boolean);
    const numericId = parts.find((p) => /^\d{5,15}$/.test(p));
    if (numericId) {
      return {
        kind: 'vimeo',
        embedUrl: `https://player.vimeo.com/video/${numericId}?dnt=1`,
      };
    }
    return { kind: 'invalid', embedUrl: '' };
  }

  if (host.includes('cloudinary.com') && parsed.pathname.includes('/video/upload/')) {
    return { kind: 'direct', embedUrl: optimizeCloudinaryVideoUrl(parsed.toString()) };
  }

  if (/\.(mp4|webm|mov)(\?.*)?$/i.test(parsed.pathname)) {
    return { kind: 'direct', embedUrl: parsed.toString() };
  }

  return { kind: 'invalid', embedUrl: '' };
}

export function filterPhotosByCategory(
  photos: PortfolioPhoto[],
  selectedCategory: string,
): PortfolioPhoto[] {
  if (!selectedCategory || selectedCategory === 'TOUT') {
    return photos;
  }
  const normalized = selectedCategory.trim().toUpperCase();
  return photos.filter((photo) => photo.category.trim().toUpperCase() === normalized);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactPayload(
  payload: ContactFormPayload,
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  if (!payload.fullName || payload.fullName.trim().length < 2) {
    errors.fullName = 'Veuillez indiquer votre nom et prénom.';
  }
  if (!payload.email || !EMAIL_PATTERN.test(payload.email.trim())) {
    errors.email = 'Veuillez saisir une adresse e-mail valide.';
  }
  if (!payload.organization || payload.organization.trim().length < 2) {
    errors.organization = 'Veuillez préciser votre club, entreprise ou organisation.';
  }
  if (!payload.serviceType || payload.serviceType.trim().length < 2) {
    errors.serviceType = 'Veuillez sélectionner un type de prestation.';
  }
  if (!payload.description || payload.description.trim().length < 15) {
    errors.description =
      'Veuillez décrire votre projet en quelques lignes (15 caractères minimum).';
  }

  return errors;
}

export function buildContactMailtoUrl(
  payload: ContactFormPayload,
  recipientEmail: string,
): string {
  const target = recipientEmail?.trim() || 'maeljunior2005@gmail.com';
  const subject = `[L'ŒIL DU SPORT] Demande — ${payload.serviceType || 'Projet sportif'} (${payload.organization || payload.fullName})`;
  const lines = [
    `Nom et prénom : ${payload.fullName}`,
    `Adresse e-mail : ${payload.email}`,
    payload.phone ? `Téléphone : ${payload.phone}` : null,
    `Club / Organisation : ${payload.organization}`,
    `Prestation souhaitée : ${payload.serviceType}`,
    payload.eventDate ? `Date de l'événement : ${payload.eventDate}` : null,
    payload.eventLocation ? `Lieu de l'événement : ${payload.eventLocation}` : null,
    payload.budget ? `Budget indicatif : ${payload.budget}` : null,
    '',
    'Description du projet :',
    payload.description,
  ].filter((line): line is string => line !== null);

  return `mailto:${encodeURIComponent(target)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

export function createSlug(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'projet';
}

export function sanitizeCmsState(raw: unknown): CmsState {
  if (!raw || typeof raw !== 'object') {
    return DEFAULT_CMS_STATE;
  }
  const obj = raw as Partial<CmsState>;
  return {
    categories:
      Array.isArray(obj.categories) && obj.categories.length > 0
        ? obj.categories.filter((c): c is string => typeof c === 'string' && c.trim().length > 0)
        : DEFAULT_CMS_STATE.categories,
    photos:
      Array.isArray(obj.photos) && obj.photos.length > 0
        ? obj.photos
        : DEFAULT_CMS_STATE.photos,
    projects:
      Array.isArray(obj.projects) && obj.projects.length > 0
        ? obj.projects
        : DEFAULT_CMS_STATE.projects,
    videos: Array.isArray(obj.videos) ? obj.videos : DEFAULT_CMS_STATE.videos,
    services:
      Array.isArray(obj.services) && obj.services.length > 0
        ? obj.services
        : DEFAULT_CMS_STATE.services,
    partners: Array.isArray(obj.partners) ? obj.partners : DEFAULT_CMS_STATE.partners,
    settings: {
      ...DEFAULT_CMS_STATE.settings,
      ...(obj.settings ?? {}),
      socials: {
        ...DEFAULT_CMS_STATE.settings.socials,
        ...(obj.settings?.socials ?? {}),
      },
    },
  };
}
