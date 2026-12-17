import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildContactMailtoUrl,
  createSlug,
  filterPhotosByCategory,
  getCloudinaryVideoPoster,
  optimizeCloudinaryUrl,
  optimizeCloudinaryVideoUrl,
  parseVideoEmbed,
  sanitizeCmsState,
  validateContactPayload,
} from './cmsLogic';
import { DEFAULT_CMS_STATE } from '../data/defaultCms';

test('optimizeCloudinaryUrl injects WebP/AVIF, auto quality, EXIF auto-orient, and width', () => {
  const input =
    'https://res.cloudinary.com/g89slk3o/image/upload/v1793971397/IMG_2507.jpg';
  const result = optimizeCloudinaryUrl(input, { width: 1200, quality: 'auto:best' });
  assert.equal(
    result,
    'https://res.cloudinary.com/g89slk3o/image/upload/f_auto,q_auto:best,a_exif,w_1200,c_limit/v1793971397/IMG_2507.jpg',
  );
});

test('optimizeCloudinaryUrl leaves local assets untouched and avoids double-transforming', () => {
  assert.equal(
    optimizeCloudinaryUrl('/src/assets/images/service_sports_photo.jpg', { width: 800 }),
    '/src/assets/images/service_sports_photo.jpg',
  );
  const alreadyOptimized =
    'https://res.cloudinary.com/g89slk3o/image/upload/f_auto,q_auto/v123/img.jpg';
  assert.equal(optimizeCloudinaryUrl(alreadyOptimized), alreadyOptimized);
});

test('optimizeCloudinaryVideoUrl and getCloudinaryVideoPoster transcode .mov to H.264 MP4 and JPEG poster', () => {
  const movUrl =
    'https://res.cloudinary.com/g89slk3o/video/upload/v1797504292/IMG_4028.mov';
  assert.equal(
    optimizeCloudinaryVideoUrl(movUrl),
    'https://res.cloudinary.com/g89slk3o/video/upload/f_mp4,vc_h264,q_auto/v1797504292/IMG_4028.mp4',
  );
  assert.equal(
    getCloudinaryVideoPoster(movUrl, 900),
    'https://res.cloudinary.com/g89slk3o/video/upload/so_1,f_jpg,q_auto,w_900/v1797504292/IMG_4028.jpg',
  );
});

test('parseVideoEmbed handles YouTube, Vimeo, direct MP4, Cloudinary MOV, and rejects unsafe schemes', () => {
  const yt = parseVideoEmbed('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  assert.equal(yt.kind, 'youtube');
  assert.equal(yt.embedUrl, 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0');

  const ytShort = parseVideoEmbed('https://youtube.com/shorts/abcDEF12345');
  assert.equal(ytShort.kind, 'youtube');
  assert.equal(ytShort.embedUrl, 'https://www.youtube-nocookie.com/embed/abcDEF12345?rel=0');

  const vimeo = parseVideoEmbed('https://vimeo.com/123456789');
  assert.equal(vimeo.kind, 'vimeo');
  assert.equal(vimeo.embedUrl, 'https://player.vimeo.com/video/123456789?dnt=1');

  const direct = parseVideoEmbed('https://cdn.example.com/reel.mp4');
  assert.equal(direct.kind, 'direct');

  const cloudinaryMov = parseVideoEmbed(
    'https://res.cloudinary.com/g89slk3o/video/upload/v1797504292/IMG_4028.mov',
  );
  assert.equal(cloudinaryMov.kind, 'direct');
  assert.ok(cloudinaryMov.embedUrl.includes('f_mp4,vc_h264,q_auto'));

  const unsafe = parseVideoEmbed('javascript:alert(1)');
  assert.equal(unsafe.kind, 'invalid');
});

test('filterPhotosByCategory returns all photos for TOUT and exact matches per discipline', () => {
  const all = filterPhotosByCategory(DEFAULT_CMS_STATE.photos, 'TOUT');
  assert.equal(all.length, 5);

  const collective = filterPhotosByCategory(DEFAULT_CMS_STATE.photos, 'SPORTS COLLECTIFS');
  assert.equal(collective.length, 2);

  const football = filterPhotosByCategory(DEFAULT_CMS_STATE.photos, 'FOOTBALL');
  assert.equal(football.length, 2);

  const individual = filterPhotosByCategory(DEFAULT_CMS_STATE.photos, 'SPORTS INDIVIDUELS');
  assert.equal(individual.length, 0);
});

test('validateContactPayload enforces required fields and email format', () => {
  const emptyErrors = validateContactPayload({
    fullName: '',
    email: 'invalid-email',
    phone: '',
    organization: '',
    serviceType: '',
    eventDate: '',
    eventLocation: '',
    budget: '',
    description: 'trop court',
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.organization);
  assert.ok(emptyErrors.serviceType);
  assert.ok(emptyErrors.description);

  const validErrors = validateContactPayload({
    fullName: 'Camille Laurent',
    email: 'camille@club-sportif.fr',
    phone: '0600000000',
    organization: 'AS Exemple',
    serviceType: 'VIDÉOGRAPHIE SPORTIVE',
    eventDate: '2026-06-14',
    eventLocation: 'Paris',
    budget: '1500€',
    description: 'Couverture photo et vidéo complète pour notre tournoi régional de fin de saison.',
  });
  assert.deepEqual(validErrors, {});
});

test('buildContactMailtoUrl encodes recipient, subject, and body cleanly', () => {
  const url = buildContactMailtoUrl(
    {
      fullName: 'Alex Martin',
      email: 'alex@example.com',
      phone: '',
      organization: 'Club Test',
      serviceType: 'PHOTOGRAPHIE SPORTIVE',
      eventDate: '2026-09-20',
      eventLocation: 'Créteil',
      budget: '',
      description: 'Reportage complet sur le match d’ouverture de la saison.',
    },
    'maeljunior2005@gmail.com',
  );
  assert.ok(url.startsWith('mailto:maeljunior2005%40gmail.com?subject='));
  assert.ok(url.includes('Club%20Test'));
});

test('createSlug and sanitizeCmsState handle edge cases safely', () => {
  assert.equal(createSlug('Événement d’Été — Finale 2026 !'), 'evenement-d-ete-finale-2026');
  const recovered = sanitizeCmsState(null);
  assert.equal(recovered.photos.length, DEFAULT_CMS_STATE.photos.length);
  assert.equal(recovered.partners.length, 0);
});
