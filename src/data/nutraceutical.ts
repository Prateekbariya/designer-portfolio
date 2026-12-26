import type { ProjectItem } from '../types/portfolio';

export const nutraceuticalCategories = [
  'All',
  'Health Supplement Packaging',
  'Protein Powder Packaging',
  'Vitamin Supplement Labels',
  'Nutritional Supplement Boxes',
  'Dietary Supplement Packaging',
  'Herbal Product Packaging',
  'Immunity Booster Packaging',
  'Wellness Product Branding',
  'Nutrition Product Labels',
  'Supplement Promotional Creatives',
] as const;

export const nutraceuticalProjects: ProjectItem[] = [
  {
    id: 'nt-real-chocotein',
    code: 'NT-01',
    discipline: 'nutraceutical',
    title: 'Chocotein Protein Bars (5 Flavours)',
    brand: 'Chocotein',
    category: 'Protein Powder Packaging',
    description:
      'Outdoor-inspired 50g protein bar wrapper series (10g Protein, 5g Fiber, Gluten Free, No Added Sugar) across 5 fruit-chocolate flavours.',
    year: '2026',
    packagingType: '50g Flow-Wrap Bar Packaging',
    designConcept:
      'Mountain silhouette storytelling with vibrant flavour-coded gradients built for active, on-the-go fitness audiences.',
    deliverables: ['5 Flavour Wrappers', 'Lifestyle Campaign Photography'],
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'AI Image Generation'],
    dimensions: '50g Bar Wrapper',
    mockupVariant: 'pouch',
    imageSrc: '/portfolio/nutra/chocotein-blueberry.jpg',
    gallery: [
      { label: 'Choco Blueberry Bar', imageSrc: '/portfolio/nutra/chocotein-blueberry.jpg' },
      { label: 'Choco Strawberry Bar', imageSrc: '/portfolio/nutra/chocotein-strawberry.jpg' },
      { label: 'Choco Grape Bar', imageSrc: '/portfolio/nutra/chocotein-grape.jpg' },
      { label: 'Choco Guava Bar', imageSrc: '/portfolio/nutra/chocotein-guava.jpg' },
      { label: 'Choco Pineapple Bar', imageSrc: '/portfolio/nutra/chocotein-pineapple.jpg' },
    ],
  },
  {
    id: 'nt-real-01',
    code: 'NT-02',
    discipline: 'nutraceutical',
    title: 'Nature Melatonin Gummies',
    brand: 'Nature — We Here For You',
    category: 'Health Supplement Packaging',
    description:
      'Complete packaging, outer carton, billboard, promo banner, and AI lifestyle campaign creatives for soothing sleep support gummies.',
    year: '2026',
    packagingType: '30 Gummies Jar & Mono Carton',
    designConcept:
      'Calming deep-purple palette with custom sleepy bear mascot, clear dietary badges, and consistent night-time campaign visuals.',
    deliverables: [
      'Bottle Label & Carton Design',
      'Outdoor Billboard Mockup',
      'Promotional Banner',
      'Lifestyle & Product Photography',
    ],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'AI Image Generation'],
    dimensions: '30 Gummies Pack + Multi-Format Ads',
    mockupVariant: 'vitamin-jar',
    imageSrc: '/portfolio/nutra/melatonin-pack.jpg',
    gallery: [
      { label: 'Jar & Carton Pack', imageSrc: '/portfolio/nutra/melatonin-pack.jpg' },
      { label: 'Promo Banner', imageSrc: '/portfolio/nutra/melatonin-promo.jpg' },
      { label: 'Billboard Mockup', imageSrc: '/portfolio/nutra/melatonin-billboard.jpg' },
      { label: 'Night Scene Shot', imageSrc: '/portfolio/nutra/melatonin-night.jpg' },
      { label: 'Lifestyle Shot', imageSrc: '/portfolio/nutra/melatonin-lifestyle.jpg' },
    ],
  },
  {
    id: 'nt-real-02',
    code: 'NT-03',
    discipline: 'nutraceutical',
    title: 'Nature Folic Acid Gummies',
    brand: 'Nature — We Here For You',
    category: 'Dietary Supplement Packaging',
    description:
      'End-to-end packaging, outer box, billboard, promotional banner, and AI-powered lifestyle creatives for berry-flavoured folic acid gummies.',
    year: '2026',
    packagingType: '30 Gummies Jar & Mono Carton',
    designConcept:
      'Vibrant berry-red identity paired with a playful panda mascot, clear nutritional benefits, and high-impact campaign storytelling.',
    deliverables: [
      'Bottle Label & Carton Design',
      'Outdoor Billboard Mockup',
      'Promotional Banner',
      'Lifestyle & Creative Renders',
    ],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'AI Image Generation'],
    dimensions: '30 Gummies Pack + Multi-Format Ads',
    mockupVariant: 'vitamin-jar',
    imageSrc: '/portfolio/nutra/folic-pack.jpg',
    gallery: [
      { label: 'Jar & Carton Pack', imageSrc: '/portfolio/nutra/folic-pack.jpg' },
      { label: 'Promo Banner', imageSrc: '/portfolio/nutra/folic-promo.jpg' },
      { label: 'Billboard Mockup', imageSrc: '/portfolio/nutra/folic-billboard.jpg' },
      { label: 'Berries Product Shot', imageSrc: '/portfolio/nutra/folic-berries.jpg' },
      { label: 'Model Lifestyle Shot', imageSrc: '/portfolio/nutra/folic-lifestyle.jpg' },
      { label: 'Beach Splash Creative', imageSrc: '/portfolio/nutra/folic-beach.jpg' },
    ],
  },
];
