import type { ProjectItem } from '../types/portfolio';

export const outdoorCategories = [
  'All',
  'Billboards & Hoardings',
  'Wall Posters',
  'Shop Banners & Signboards',
  'Exhibition Stall Designs',
  'Standees & Retail Branding',
] as const;

export const outdoorProjects: ProjectItem[] = [
  {
    id: 'od-real-melatonin-billboard',
    code: 'OD-01',
    discipline: 'branding',
    title: 'Nature Melatonin Gummies — Outdoor Billboard',
    brand: 'Nature — We Here For You',
    category: 'Billboards & Hoardings',
    description:
      'High-impact highway & city outdoor billboard campaign creative for Nature Melatonin Gummies featuring bold product visibility and night-time sleep messaging.',
    year: '2026',
    packagingType: 'Large-Format Outdoor Hoarding',
    deliverables: ['Billboard Artwork', 'Realistic Outdoor Mockup'],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'AI Image Generation'],
    dimensions: 'Outdoor Hoarding Format',
    mockupVariant: 'poster',
    imageSrc: '/portfolio/nutra/melatonin-billboard.jpg',
  },
  {
    id: 'od-real-folic-billboard',
    code: 'OD-02',
    discipline: 'branding',
    title: 'Nature Folic Acid Gummies — Outdoor Billboard',
    brand: 'Nature — We Here For You',
    category: 'Billboards & Hoardings',
    description:
      'Eye-catching berry-red outdoor billboard mockup designed for instant roadside readability and strong brand recall.',
    year: '2026',
    packagingType: 'Large-Format Outdoor Hoarding',
    deliverables: ['Billboard Artwork', 'Realistic Outdoor Mockup'],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'AI Image Generation'],
    dimensions: 'Outdoor Hoarding Format',
    mockupVariant: 'poster',
    imageSrc: '/portfolio/nutra/folic-billboard.jpg',
  },
];
