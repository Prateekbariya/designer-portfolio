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
    yearsExperience: 'Packaging & Brand Specialist',
    availability: 'Available for Freelance & Agency Projects',
    intro:
      'I am a Graphic Designer & Visual Brand Specialist focused on helping pharmaceutical, nutraceutical, and cosmetic brands communicate trust, clarity, and distinction — from regulatory-conscious medicine cartons to luxury beauty shelves and high-converting social media feeds.',
    industryExpertise:
      'Pharmaceutical Packaging, Nutraceutical Product Lines, Cosmetic & Personal Care Branding, Social Media Campaigns, and Print Collateral.',
    philosophy:
      'Great packaging earns a second glance before a single word is read. Every color, grid line, hierarchy shift, and finish should serve the product’s credibility and the customer’s confidence.',
    creativeApproach:
      'I pair strategic research and shelf positioning with disciplined typography, clean dielines, and print-accurate production files — ensuring designs look equally sharp in hand and across digital touchpoints.',
    portraitSrc: undefined,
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
      facebook: 'https://www.facebook.com/pratik.baria.71',
      instagram: 'https://www.instagram.com/prateek_baria',
      behance: 'https://www.behance.net/pratikbaria',
      linkedin: '',
    },
  },
};

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'pharmaceutical', label: 'Pharmaceutical' },
  { id: 'nutraceutical', label: 'Nutraceutical' },
  { id: 'cosmetics', label: 'Cosmetics' },
  { id: 'social-media', label: 'Social Media' },
  { id: 'branding', label: 'Branding' },
  { id: 'contact', label: 'Contact' },
] as const;
