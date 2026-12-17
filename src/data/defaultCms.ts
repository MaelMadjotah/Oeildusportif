import type { CmsState } from '../types/cms.ts';

export const FOUNDER_PORTRAIT_URL =
  'https://res.cloudinary.com/g89slk3o/image/upload/v1793976718/IMG_3781.jpg';

export const DEFAULT_CATEGORIES: string[] = [
  'FOOTBALL',
  'SPORTS COLLECTIFS',
  'SPORTS INDIVIDUELS',
  'ÉVÉNEMENTS SPORTIFS',
  'PORTRAITS SPORTIFS',
  'REPORTAGES & COULISSES',
];

export const VIDEOGRAPHY_OFFERINGS: { number: string; title: string; summary: string }[] = [
  {
    number: '01',
    title: 'Highlights sportifs',
    summary: 'Montages rythmés concentrés sur les temps forts et les gestes décisifs.',
  },
  {
    number: '02',
    title: 'Aftermovies',
    summary: 'Récits cinématographiques restituant l’énergie complète d’une compétition ou d’un tournoi.',
  },
  {
    number: '03',
    title: 'Vidéos promotionnelles',
    summary: 'Films courts conçus pour valoriser un club, un équipementier ou un lancement de saison.',
  },
  {
    number: '04',
    title: 'Captation de compétitions',
    summary: 'Couverture terrain fluide et réactive au plus près des actions et du banc.',
  },
  {
    number: '05',
    title: 'Présentation d’athlètes',
    summary: 'Portraits filmés mettant en lumière le caractère, la discipline et la gestuelle d’un sportif.',
  },
  {
    number: '06',
    title: 'Vidéos pour les clubs',
    summary: 'Capsules matchday, annonces d’effectif et contenus de fidélisation pour vos supporters.',
  },
  {
    number: '07',
    title: 'Contenus verticaux Instagram & TikTok',
    summary: 'Formats 9:16 natifs pensés pour la rétention, le rythme et la diffusion sociale.',
  },
  {
    number: '08',
    title: 'Reportages & documentaires sportifs',
    summary: 'Immersion en coulisses : vestiaires, préparation, tension d’avant-match et émotions vraies.',
  },
];

export const TARGET_PARTNERS: { index: string; label: string; detail: string }[] = [
  {
    index: '01',
    label: 'Clubs sportifs',
    detail: 'Identité visuelle de saison, jours de match, portraits d’effectif et réseaux sociaux.',
  },
  {
    index: '02',
    label: 'Fédérations',
    detail: 'Couverture officielle de championnats, rassemblements et compétitions régionales ou nationales.',
  },
  {
    index: '03',
    label: 'Organisateurs d’événements',
    detail: 'Reportage photo et aftermovie dédiés à la mise en valeur des participants et partenaires.',
  },
  {
    index: '04',
    label: 'Marques sportives',
    detail: 'Productions éditoriales en conditions réelles d’effort, de terrain et de mouvement.',
  },
  {
    index: '05',
    label: 'Agences événementielles',
    detail: 'Captation réactive et livrables calibrés pour la presse, le digital et la communication.',
  },
  {
    index: '06',
    label: 'Athlètes',
    detail: 'Construction d’image personnelle, portfolio média et formats courts à fort impact.',
  },
];

export const DEFAULT_CMS_STATE: CmsState = {
  categories: DEFAULT_CATEGORIES,
  photos: [
    {
      id: 'photo-05',
      projectId: 'proj-football-nocturne',
      title: 'Duel sous projecteurs',
      category: 'FOOTBALL',
      url: 'https://res.cloudinary.com/g89slk3o/image/upload/v1793971394/IMG_9071_1.jpg',
      alt: 'Photographie sportive originale L’ŒIL DU SPORT — Duel de football en nocturne sous les projecteurs',
      caption:
        'Un contre un saisi en pleine lumière de stade nocturne : intensité du regard, appuis tendus et contraste franc sur pelouse.',
      orientation: 'square',
      objectPosition: '50% 35%',
      isHero: true,
      isOriginalWork: true,
      layoutVariant: 'square-feature',
    },
    {
      id: 'photo-01',
      projectId: 'proj-handball-action',
      title: 'Suspension face au but',
      category: 'SPORTS COLLECTIFS',
      url: 'https://res.cloudinary.com/g89slk3o/image/upload/v1793971397/IMG_2507.jpg',
      alt: 'Photographie sportive originale L’ŒIL DU SPORT — Tir en suspension de handball face au gardien',
      caption:
        'Instant décisif en plein envol au-dessus de la zone : l’attaquant arme son tir tandis que le gardien s’étend pour fermer l’angle.',
      orientation: 'portrait',
      objectPosition: '50% 38%',
      isOriginalWork: true,
      layoutVariant: 'feature-tall',
    },
    {
      id: 'photo-04',
      projectId: 'proj-football-hiver',
      title: 'Impact dans la brume',
      category: 'FOOTBALL',
      url: 'https://res.cloudinary.com/g89slk3o/image/upload/v1793971396/IMG_9320.jpg',
      alt: 'Photographie sportive originale L’ŒIL DU SPORT — Duel physique de football sous ciel hivernal brumeux',
      caption:
        'Atmosphère hivernale brute : épaule contre épaule sur terrain humide, cadré au cœur de l’engagement physique.',
      orientation: 'portrait',
      objectPosition: '50% 42%',
      isOriginalWork: true,
      layoutVariant: 'editorial-large',
    },
    {
      id: 'photo-03',
      projectId: 'proj-handball-action',
      title: 'Libération du tir',
      category: 'SPORTS COLLECTIFS',
      url: 'https://res.cloudinary.com/g89slk3o/image/upload/v1793971396/IMG_2019.jpg',
      alt: 'Photographie sportive originale L’ŒIL DU SPORT — Extension et tir en match de handball en salle',
      caption:
        'Extension complète sur parquet, ballon déjà propulsé dans les airs : la géométrie du geste figée à haute vitesse.',
      orientation: 'portrait',
      objectPosition: '50% 45%',
      isOriginalWork: true,
      layoutVariant: 'editorial-medium',
    },
    {
      id: 'photo-02',
      projectId: 'proj-football-touche',
      title: 'Ligne de touche',
      category: 'PORTRAITS SPORTIFS',
      url: 'https://res.cloudinary.com/g89slk3o/image/upload/v1793971397/IMG_7300.jpg',
      alt: 'Photographie sportive originale L’ŒIL DU SPORT — Footballeur ballon sous le bras le long de la ligne de touche',
      caption:
        'Foulée concentrée le long de la ligne blanche, ballon calé contre le flanc : un instant de respiration entre deux séquences de jeu.',
      orientation: 'tall',
      objectPosition: '50% 22%',
      isOriginalWork: true,
      layoutVariant: 'portrait-strip',
    },
  ],
  projects: [
    {
      id: 'proj-football-nocturne',
      slug: 'football-en-nocturne',
      title: 'Football en nocturne',
      category: 'FOOTBALL',
      description:
        'Série réalisée en bord de terrain sous l’éclairage des projecteurs. Travail sur les contrastes nocturnes, les duels rapprochés et la lecture immédiate de la vitesse de jeu.',
      coverPhotoId: 'photo-05',
      photoIds: ['photo-05'],
      videoIds: ['video-03', 'video-05'],
    },
    {
      id: 'proj-handball-action',
      slug: 'intensite-handball-en-salle',
      title: 'Intensité en salle — Handball',
      category: 'SPORTS COLLECTIFS',
      description:
        'Captation au ras du terrain des impulsions, des tirs en suspension et des duels défensifs en gymnase. L’accent est mis sur la hauteur de saut, la tension des appuis et l’instant exact où le ballon quitte la main.',
      coverPhotoId: 'photo-01',
      photoIds: ['photo-01', 'photo-03'],
      videoIds: ['video-04'],
    },
    {
      id: 'proj-football-hiver',
      slug: 'engagement-sur-terrain-hivernal',
      title: 'Engagement d’hiver',
      category: 'FOOTBALL',
      description:
        'Reportage photographique en lumière naturelle diffuse. Une approche documentaire mettant en relief l’âpreté des duels et l’atmosphère particulière des rencontres disputées sous la brume.',
      coverPhotoId: 'photo-04',
      photoIds: ['photo-04'],
      videoIds: ['video-02', 'video-01'],
    },
    {
      id: 'proj-football-touche',
      slug: 'regard-de-terrain',
      title: 'Regard de terrain',
      category: 'PORTRAITS SPORTIFS',
      description:
        'Portrait en mouvement saisi sur la ligne de touche. Entre concentration silencieuse et géométrie du terrain, cette série s’attache à l’attitude individuelle de l’athlète.',
      coverPhotoId: 'photo-02',
      photoIds: ['photo-02'],
      videoIds: [],
    },
  ],
  videos: [
    {
      id: 'video-04',
      title: 'Séquence offensive — Handball',
      category: 'Captation de compétitions · Handball',
      format: 'horizontal',
      embedUrl:
        'https://res.cloudinary.com/g89slk3o/video/upload/v1797504292/IMG_4028.mov',
      thumbnailUrl:
        'https://res.cloudinary.com/g89slk3o/video/upload/so_1,f_jpg,q_auto,w_1200/v1797504292/IMG_4028.jpg',
      description:
        'Captation en format horizontal 16:9 d’une phase d’attaque placée en salle : circulation rapide du ballon, lecture défensive et intensité face au but.',
    },
    {
      id: 'video-03',
      title: 'Transition offensive — Football',
      category: 'Highlights sportifs · Football',
      format: 'horizontal',
      embedUrl:
        'https://res.cloudinary.com/g89slk3o/video/upload/v1797504277/ScreenRecording_08-17-2026_23-30-45_1.mov',
      thumbnailUrl:
        'https://res.cloudinary.com/g89slk3o/video/upload/so_1,f_jpg,q_auto,w_1200/v1797504277/ScreenRecording_08-17-2026_23-30-45_1.jpg',
      description:
        'Séquence de match en plan large mettant en relief les appels en profondeur, la vitesse de transition et l’occupation des espaces.',
    },
    {
      id: 'video-05',
      title: 'Construction au milieu — Football',
      category: 'Captation de compétitions · Football',
      format: 'horizontal',
      embedUrl:
        'https://res.cloudinary.com/g89slk3o/video/upload/v1797504311/ScreenRecording_08-18-2026_05-49-24_1_1.mov',
      thumbnailUrl:
        'https://res.cloudinary.com/g89slk3o/video/upload/so_1,f_jpg,q_auto,w_1200/v1797504311/ScreenRecording_08-18-2026_05-49-24_1_1.jpg',
      description:
        'Vue d’ensemble captant la mise en place collective autour du rond central, les enchaînements rapides et la projection vers l’avant.',
    },
    {
      id: 'video-02',
      title: 'Intensité en match — Format 9:16',
      category: 'Contenus verticaux · Instagram & TikTok',
      format: 'vertical',
      embedUrl:
        'https://res.cloudinary.com/g89slk3o/video/upload/v1797504254/D8DA9678-0FB0-4737-93A5-B7CE01ACE56D.mp4',
      thumbnailUrl:
        'https://res.cloudinary.com/g89slk3o/video/upload/so_1,f_jpg,q_auto,w_900/v1797504254/D8DA9678-0FB0-4737-93A5-B7CE01ACE56D.jpg',
      description:
        'Captation verticale native en bord de tribune : duels au milieu de terrain, rythme soutenu et cadrage pensé pour la diffusion mobile.',
    },
    {
      id: 'video-01',
      title: 'Action terrain — Reel Football',
      category: 'Highlights sportifs · Format 9:16',
      format: 'vertical',
      embedUrl:
        'https://res.cloudinary.com/g89slk3o/video/upload/v1797504247/v24044gl0000d4ch9gfog65hovguq8rg.mov',
      thumbnailUrl:
        'https://res.cloudinary.com/g89slk3o/video/upload/so_1,f_jpg,q_auto,w_900/v1797504247/v24044gl0000d4ch9gfog65hovguq8rg.jpg',
      description:
        'Extrait vertical dynamique pensé pour Instagram et TikTok : appels de balle, courses appuyées et énergie du match.',
    },
  ],
  services: [
    {
      id: 'service-01',
      number: '01',
      title: 'PHOTOGRAPHIE SPORTIVE',
      shortDescription:
        'Capturer les actions, les émotions, les performances et les instants décisifs.',
      imageUrl: '/src/assets/images/service_sports_photo_1797501282607.jpg',
      imageAlt: 'Illustration de prestation — Objectif téléphoto en bord de terrain lors d’un match nocturne',
      isIllustration: true,
    },
    {
      id: 'service-02',
      number: '02',
      title: 'VIDÉOGRAPHIE SPORTIVE',
      shortDescription:
        'Produire des vidéos immersives et dynamiques qui racontent une histoire.',
      imageUrl: '/src/assets/images/service_sports_video_1797501281398.jpg',
      imageAlt: 'Illustration de prestation — Caméra cinéma stabilisée au bord d’une piste sportive',
      isIllustration: true,
    },
    {
      id: 'service-03',
      number: '03',
      title: 'COUVERTURE D’ÉVÉNEMENTS',
      shortDescription:
        'Accompagner les organisateurs dans la couverture photographique et audiovisuelle de leurs événements sportifs.',
      imageUrl: '/src/assets/images/service_event_coverage_1797501281913.jpg',
      imageAlt: 'Illustration de prestation — Arène sportive indoor éclairée avant le coup d’envoi',
      isIllustration: true,
    },
    {
      id: 'service-04',
      number: '04',
      title: 'CONTENU & COMMUNICATION SPORTIVE',
      shortDescription:
        'Créer des contenus visuels professionnels pour les clubs, les athlètes, les marques et les organisations sportives.',
      imageUrl: '/src/assets/images/service_sports_comms_1797501282709.jpg',
      imageAlt: 'Illustration de prestation — Station d’étalonnage et planches contact sportives en studio',
      isIllustration: true,
    },
  ],
  partners: [],
  settings: {
    contactEmail: 'maeljunior2005@gmail.com',
    formspreeEndpoint: '',
    locationLabel: 'Île-de-France & déplacements France',
    socials: {
      instagram: 'https://www.instagram.com/',
      tiktok: 'https://www.tiktok.com/',
      youtube: 'https://www.youtube.com/',
      linkedin: 'https://www.linkedin.com/',
    },
  },
};
