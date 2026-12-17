export type PhotoOrientation = 'portrait' | 'tall' | 'square' | 'landscape';

export interface PortfolioPhoto {
  id: string;
  projectId: string;
  title: string;
  category: string;
  url: string;
  alt: string;
  caption: string;
  orientation: PhotoOrientation;
  objectPosition?: string;
  date?: string;
  location?: string;
  isHero?: boolean;
  isOriginalWork: boolean;
  layoutVariant?: 'feature-tall' | 'editorial-large' | 'editorial-medium' | 'square-feature' | 'portrait-strip';
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  date?: string;
  location?: string;
  description: string;
  coverPhotoId: string;
  photoIds: string[];
  videoIds: string[];
}

export type VideoOrientation = 'horizontal' | 'vertical';

export interface VideoItem {
  id: string;
  title: string;
  category: string;
  format: VideoOrientation;
  embedUrl: string;
  thumbnailUrl?: string;
  description: string;
  duration?: string;
  date?: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  imageUrl: string;
  imageAlt: string;
  isIllustration: boolean;
}

export interface PartnerItem {
  id: string;
  name: string;
  logoUrl?: string;
  websiteUrl?: string;
  category?: string;
}

export interface SocialLinks {
  instagram: string;
  tiktok: string;
  youtube: string;
  linkedin: string;
}

export interface SiteSettings {
  contactEmail: string;
  formspreeEndpoint: string;
  locationLabel: string;
  socials: SocialLinks;
}

export interface CmsState {
  categories: string[];
  photos: PortfolioPhoto[];
  projects: PortfolioProject[];
  videos: VideoItem[];
  services: ServiceItem[];
  partners: PartnerItem[];
  settings: SiteSettings;
}

export interface ContactFormPayload {
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  serviceType: string;
  eventDate: string;
  eventLocation: string;
  budget: string;
  description: string;
  formspreeEndpoint?: string;
}

export interface ContactValidationErrors {
  fullName?: string;
  email?: string;
  organization?: string;
  serviceType?: string;
  description?: string;
}

export interface ContactSubmissionResponse {
  ok: boolean;
  emailSent: boolean;
  deliveryMode: 'resend' | 'webhook' | 'mailto_required';
  recipientEmail: string;
  message: string;
  mailtoUrl?: string;
  inquiryId?: string;
  errors?: ContactValidationErrors;
}
