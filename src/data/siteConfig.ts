import type { SiteConfig } from '../types/portfolio';

/**
 * SINGLE-SOURCE PROFILE & CONTACT CONFIGURATION
 * Replace every bracketed placeholder below with your real details.
 * No fake contact information or invented credentials are used.
 */
export const siteConfig: SiteConfig = {
  designerName: 'Pratik Bariya',
  studioWordmark: 'MASTER CREATIVE DESIGNER',
  professionalTitle: 'Graphic Designer & Visual Brand Specialist',
  heroHeadline: 'Creative Designs That Make Brands Stand Out.',
  heroSubtext:
    'Transforming ideas into impactful visual experiences through pharmaceutical branding, product packaging, cosmetic design, and social media creatives.',
  heroIntro:
    'Dedicated to building sharp, print-ready packaging systems and scroll-stopping digital campaigns across healthcare, wellness, and beauty.',
  about: {
    yearsExperience: '10+ Years Experience',
    availability: 'Available for Freelance & Agency Projects',
    intro:
      'Graphic Designer with 10 years of experience in packaging design (pharmaceutical and cosmetic), brand identity, logo design, and marketing collateral for print and digital. Skilled in 2D & 3D mockups, logo animation, video editing, and social media content using Adobe Creative Suite and CorelDRAW — plus AI-generated images and AI videos.',
    industryExpertise:
      'Pharmaceutical Packaging, Nutraceutical Product Lines, Cosmetic & Personal Care Branding, Social Media Campaigns, and Print Collateral.',
    philosophy:
      'Great packaging earns a second glance before a single word is read. Every color, grid line, hierarchy shift, and finish should serve the product’s credibility and the customer’s confidence.',
    creativeApproach:
      'I pair strategic research and shelf positioning with disciplined typography, clean dielines, and print-accurate production files — ensuring designs look equally sharp in hand and across digital touchpoints.',
    portraitSrc: '/profile.jpg',
  },
  contact: {
    headline: "Have a Project in Mind? Let's Create Something Amazing.",
    emailPlaceholder: 'creativemstdesigner@gmail.com',
    phonePlaceholder: '+91 99793 17877',
    whatsappPlaceholder: '+91 99793 17877',
    /** Digits only including country code to enable live WhatsApp chat. */
    whatsappDigits: '919979317877',
    locationPlaceholder: 'Vadodara, Gujarat',
    socialLinks: {
      facebook: 'https://www.facebook.com/MasterCreativeDesigner',
      instagram: 'https://www.instagram.com/master_creative_designer/',
      behance: 'https://www.behance.net/pratikbaria',
      youtube: 'https://www.youtube.com/@mastercreativedesigner',
      linkedin: '',
    },
  },
};

export interface NavSubItem {
  id: string;
  label: string;
  note: string;
}

export interface NavItem {
  id: string;
  label: string;
  children?: NavSubItem[];
}

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  {
    id: 'portfolio',
    label: 'Portfolio',
    children: [
      { id: 'pharmaceutical', label: 'Pharmaceutical Design', note: 'Cartons, labels, syrups & brochures' },
      { id: 'nutraceutical', label: 'Nutraceutical Product Design', note: 'Supplements, gummies & protein bars' },
      { id: 'cosmetics', label: 'Cosmetics & Beauty Design', note: 'Skincare, hair oil & beauty masks' },
      { id: 'fmcg', label: 'FMCG Packaging', note: 'Spices, juices, water & homecare' },
      { id: 'branding', label: 'Branding & Other Creative Work', note: 'Brochures, posters & invitations' },
      { id: 'social-media', label: 'Social Media Creative Portfolio', note: 'Instagram posts, carousels & promos' },
      { id: 'outdoor', label: 'Outdoor, Billboard & Exhibition', note: 'Hoardings, wall posters & stall branding' },
      { id: 'process', label: 'My Design Process', note: '6-step workflow from brief to print' },
    ],
  },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];
