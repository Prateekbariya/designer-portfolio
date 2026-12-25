import type { ProjectItem } from '../types/portfolio';

export const fmcgCategories = [
  'All',
  'Beverages & Juices',
  'Drinking Water',
  'Homecare',
] as const;

export const fmcgProjects: ProjectItem[] = [
  {
    id: 'hm-real-divyadhup',
    code: 'HC-01',
    discipline: 'branding',
    title: 'Divyadhup Incense Sticks Series',
    brand: 'Divyadhup',
    category: 'Homecare',
    description:
      'Luxury incense stick box packaging line across Rose, Sandalwood, and Lavender fragrances featuring mandala line art and warm spiritual styling.',
    year: '2026',
    packagingType: 'Incense Stick Box (20 Sticks / 15g)',
    designConcept:
      'Fragrance-coded rich pastel and earth tones paired with delicate gold-style mandala geometry for premium pooja & homecare shelf appeal.',
    deliverables: ['3 Fragrance Box Designs', 'Studio Lifestyle Renders'],
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'AI Image Generation'],
    dimensions: '20 Sticks / 15g Box',
    mockupVariant: 'carton-box',
    imageSrc: '/portfolio/homecare/divyadhup-rose.jpg',
    gallery: [
      { label: 'Rose Fragrance', imageSrc: '/portfolio/homecare/divyadhup-rose.jpg' },
      { label: 'Sandalwood Fragrance', imageSrc: '/portfolio/homecare/divyadhup-sandalwood.jpg' },
      { label: 'Lavender Fragrance', imageSrc: '/portfolio/homecare/divyadhup-lavender.jpg' },
    ],
  },
  {
    id: 'hm-real-toilet-cleaner',
    code: 'HC-02',
    discipline: 'branding',
    title: 'SAC Adeshwar Eco Toilet Bowl Cleaner',
    brand: 'SAC Adeshwar',
    category: 'Homecare',
    description:
      '1 Litre organic acid formula toilet bowl cleaner label design with crisp lemon-fresh visual energy and clear benefit badges.',
    year: '2026',
    packagingType: '1 Litre Angled Neck Bottle Label',
    deliverables: ['Die-Cut Bottle Label', 'Realistic Product Mockup'],
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    dimensions: '1 Litre Bottle',
    mockupVariant: 'syrup-bottle',
    imageSrc: '/portfolio/homecare/toilet-cleaner-promo.jpg',
    gallery: [
      { label: 'Promotional Feature Poster', imageSrc: '/portfolio/homecare/toilet-cleaner-promo.jpg' },
      { label: 'Product Bottle Render', imageSrc: '/portfolio/homecare/toilet-cleaner.jpg' },
    ],
  },
  {
    id: 'fm-real-sky-pure',
    code: 'FM-01',
    discipline: 'branding',
    title: 'Sky Pure — Premium Drinking Water',
    brand: 'Sky Pure',
    category: 'Drinking Water',
    description:
      'Vertical 1000ml mineral water bottle label design paired with mountain-source aesthetics, ice splash product renders, and office lifestyle creatives.',
    year: '2026',
    packagingType: '1000ml PET Bottle Wrap Label',
    designConcept:
      'Deep royal-purple vertical label band with crisp snow-peak line illustration for clean, unmistakable shelf distinction.',
    deliverables: [
      'Bottle Label Design',
      'Ice Splash Hero Render',
      'Mountain Stream & Office Lifestyle Visuals',
    ],
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'AI Image Generation'],
    dimensions: '1000 ml Bottle Label',
    mockupVariant: 'syrup-bottle',
    imageSrc: '/portfolio/sky-pure/ice-splash.jpg',
    gallery: [
      { label: 'Ice Splash Creative', imageSrc: '/portfolio/sky-pure/ice-splash.jpg' },
      { label: 'Mountain Stream Visual', imageSrc: '/portfolio/sky-pure/mountain-stream.jpg' },
      { label: 'Office Lifestyle Post', imageSrc: '/portfolio/sky-pure/office-lifestyle.jpg' },
    ],
  },
  {
    id: 'fm-real-pure-nature',
    code: 'FM-02',
    discipline: 'branding',
    title: 'Pure Nature FreshDrop — 250ml Juice Cans',
    brand: 'Pure Nature',
    category: 'Beverages & Juices',
    description:
      'Complete 6-flavour FMCG beverage can packaging line (Kiwi, Guava, Strawberry, Orange, Apple & Grape) with 100% natural, no-added-sugar positioning and clean nutrition layout.',
    year: '2026',
    packagingType: '250ml Aluminium Beverage Cans',
    designConcept:
      'Crisp white matte base with bold colour-coded flavour typography and fresh fruit splashes for immediate shelf recall.',
    deliverables: [
      '6 Flavour Can Wraps',
      'Nutrition Facts & Barcode Grid',
      'Solo & Group 3D Mockups',
    ],
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    dimensions: '250 ml Can Wrap',
    mockupVariant: 'carton-box',
    imageSrc: '/portfolio/pure-nature/group-apple-orange-kiwi.jpg',
    gallery: [
      { label: 'Apple, Orange & Kiwi', imageSrc: '/portfolio/pure-nature/group-apple-orange-kiwi.jpg' },
      { label: 'Apple, Kiwi & Guava', imageSrc: '/portfolio/pure-nature/group-apple-kiwi-guava.jpg' },
      { label: 'Grape, Strawberry & Guava', imageSrc: '/portfolio/pure-nature/group-grape-straw-guava.jpg' },
      { label: 'Strawberry, Orange & Guava', imageSrc: '/portfolio/pure-nature/group-straw-orange-guava.jpg' },
      { label: 'Orange, Guava & Apple', imageSrc: '/portfolio/pure-nature/group-orange-guava-apple.jpg' },
      { label: 'Kiwi Flavour', imageSrc: '/portfolio/pure-nature/kiwi.jpg' },
      { label: 'Guava Flavour', imageSrc: '/portfolio/pure-nature/guava.jpg' },
      { label: 'Strawberry Flavour', imageSrc: '/portfolio/pure-nature/strawberry.jpg' },
      { label: 'Orange Flavour', imageSrc: '/portfolio/pure-nature/orange.jpg' },
      { label: 'Apple Flavour', imageSrc: '/portfolio/pure-nature/apple.jpg' },
      { label: 'Grape Flavour', imageSrc: '/portfolio/pure-nature/grape.jpg' },
    ],
  },
];
