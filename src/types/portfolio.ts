export type Discipline =
  | 'pharmaceutical'
  | 'nutraceutical'
  | 'cosmetics'
  | 'social-media'
  | 'branding';

export type MockupVariant =
  | 'carton-box'
  | 'blister-pack'
  | 'syrup-bottle'
  | 'label-sheet'
  | 'brochure'
  | 'promo-card'
  | 'brand-board'
  | 'protein-tub'
  | 'vitamin-jar'
  | 'pouch'
  | 'dropper-bottle'
  | 'cream-jar'
  | 'shampoo-pair'
  | 'perfume-box'
  | 'tube'
  | 'ig-post'
  | 'ig-carousel'
  | 'story-vertical'
  | 'banner-wide'
  | 'logo-mark'
  | 'business-card'
  | 'poster'
  | 'catalogue';

export interface ProjectItem {
  id: string;
  code: string;
  discipline: Exclude<Discipline, 'social-media'>;
  title: string;
  brand: string;
  category: string;
  description: string;
  year: string;
  packagingType?: string;
  designConcept?: string;
  deliverables: string[];
  tools: string[];
  dimensions?: string;
  mockupVariant: MockupVariant;
  /** Replace with imported/public image path when real mockup artwork is ready */
  imageSrc?: string;
  /** Optional additional images for the detail modal gallery */
  gallery?: Array<{
    label: string;
    imageSrc?: string;
    mockupVariant?: MockupVariant;
  }>;
  accentNote?: string;
}

export type SocialAspect = 'square' | 'portrait' | 'story' | 'landscape';

export interface SocialCreativeItem {
  id: string;
  code: string;
  title: string;
  category: string;
  platform: string;
  formatLabel: string;
  aspect: SocialAspect;
  caption: string;
  tools: string[];
  mockupVariant: MockupVariant;
  /** Replace with imported/public image path when real creative is ready */
  imageSrc?: string;
  /** Optional multi-slide carousel images for Instagram Carousel posts */
  slides?: Array<{ label: string; imageSrc: string }>;
  featured?: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  iconName:
    | 'MessageSquareText'
    | 'Search'
    | 'Lightbulb'
    | 'PenTool'
    | 'SlidersHorizontal'
    | 'PackageCheck';
}

export interface SkillGroup {
  group: string;
  description: string;
  items: string[];
}

export interface SiteConfig {
  designerName: string;
  studioWordmark: string;
  professionalTitle: string;
  heroHeadline: string;
  heroSubtext: string;
  heroIntro: string;
  about: {
    yearsExperience: string;
    availability: string;
    intro: string;
    industryExpertise: string;
    philosophy: string;
    creativeApproach: string;
    portraitSrc?: string;
  };
  contact: {
    headline: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    whatsappPlaceholder: string;
    /** Set digits only with country code, e.g. '919876543210'. Leave empty to keep placeholder mode. */
    whatsappDigits: string;
    locationPlaceholder: string;
    socialLinks: {
      facebook: string;
      instagram: string;
      behance: string;
      linkedin: string;
    };
  };
}
