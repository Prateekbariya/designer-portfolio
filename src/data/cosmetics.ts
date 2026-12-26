import type { ProjectItem } from '../types/portfolio';

export const cosmeticCategories = [
  'All',
  'Skincare Packaging',
  'Face Cream Packaging',
  'Serum Bottle Labels',
  'Shampoo & Conditioner Packaging',
  'Hair Oil Packaging',
  'Cosmetic Product Boxes',
  'Beauty Product Branding',
  'Perfume Packaging',
  'Beauty Promotional Creatives',
  'Personal Care Product Design',
] as const;

export const cosmeticProjects: ProjectItem[] = [
  {
    id: 'cs-real-hairolyn',
    code: 'CS-01',
    discipline: 'cosmetics',
    title: 'Hairolyn Herbal Hair Growth Oil',
    brand: 'Hairolyn',
    category: 'Hair Oil Packaging',
    description:
      'Ayurvedic herbal hair growth oil bottle packaging crafted in dual Yellow & Royal Maroon editions with botanical line textures and clear benefit seals.',
    year: '2026',
    packagingType: '200ml Flip-Top Hair Oil Bottle',
    designConcept:
      'Traditional Ayurvedic trust blended with rich metallic caps and modern benefit iconography.',
    deliverables: ['Bottle Label (2 Variants)', 'Botanical Studio Renders'],
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    dimensions: '200 ml Bottle',
    mockupVariant: 'dropper-bottle',
    imageSrc: '/portfolio/cosmetics/hairolyn-maroon.jpg',
    gallery: [
      { label: 'Royal Maroon Edition', imageSrc: '/portfolio/cosmetics/hairolyn-maroon.jpg' },
      { label: 'Ayurvedic Yellow Edition', imageSrc: '/portfolio/cosmetics/hairolyn-yellow.jpg' },
    ],
  },
  {
    id: 'cs-real-face-wash',
    code: 'CS-02',
    discipline: 'cosmetics',
    title: 'Gentle Face Wash — Botanical Extracts',
    brand: 'Clean Skincare Concept',
    category: 'Skincare Packaging',
    description:
      'Minimalist 100ml face wash squeeze tube featuring emerald botanical foil header and crisp, uncluttered clean-beauty typography.',
    year: '2026',
    packagingType: '100ml Squeeze Tube',
    designConcept:
      'Deep forest green botanical top band contrasted against matte white stock conveys purity and gentle daily care.',
    deliverables: ['Tube Artwork', 'Nature Photography Mockup'],
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    dimensions: '100 ml / 3.53 FL.OZ',
    mockupVariant: 'tube',
    imageSrc: '/portfolio/cosmetics/gentle-face-wash.jpg',
    gallery: [
      { label: 'Botanical Flatlay', imageSrc: '/portfolio/cosmetics/gentle-face-wash.jpg' },
      { label: 'Warm Studio Stone Shot', imageSrc: '/portfolio/cosmetics/gentle-face-wash-stone.jpg' },
      { label: 'Forest Moss Shot', imageSrc: '/portfolio/cosmetics/gentle-face-wash-moss.jpg' },
    ],
  },
  {
    id: 'cs-real-masks',
    code: 'CS-03',
    discipline: 'cosmetics',
    title: 'Facial Sheet Mask Collection',
    brand: 'Skincare Packaging Series',
    category: 'Skincare Packaging',
    description:
      'Cohesive single-use facial sheet mask pouch packaging series featuring colour-coded variants, front/back instruction diagrams, and clean botanical illustrations.',
    year: '2026',
    packagingType: 'Single-Sachet Sheet Mask Pouch',
    designConcept:
      'Bright variant-specific pastel headers paired with clean white ingredient panels and illustrated usage icons for effortless shelf differentiation.',
    deliverables: [
      'Front & Back Pouch Artwork',
      'How-to-Use Icon Set',
      'Botanical Studio Mockups',
    ],
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    dimensions: 'Standard Sheet Mask Sachet',
    mockupVariant: 'pouch',
    imageSrc: '/portfolio/cosmetics/mask-lifestyle.jpg',
    gallery: [
      { label: 'Lifestyle Showcase', imageSrc: '/portfolio/cosmetics/mask-lifestyle.jpg' },
      { label: 'Hyaluronic — Deep Moisturizing', imageSrc: '/portfolio/cosmetics/mask-hyaluronic.jpg' },
      { label: 'Charcoal — Perfect D-Toxing', imageSrc: '/portfolio/cosmetics/mask-charcoal.jpg' },
      { label: 'Aloe Vera — Skin Soothing', imageSrc: '/portfolio/cosmetics/mask-aloe-vera.jpg' },
      { label: 'Snail — Ultra Lifting', imageSrc: '/portfolio/cosmetics/mask-snail.jpg' },
      { label: 'Diamond — Express Shining', imageSrc: '/portfolio/cosmetics/mask-diamond.jpg' },
      { label: 'Bee Venom — Anti-Age Control', imageSrc: '/portfolio/cosmetics/mask-bee-venom.jpg' },
      { label: 'Caviar — Active Nourishing', imageSrc: '/portfolio/cosmetics/mask-caviar.jpg' },
      { label: 'Hemp — Total Regeneration', imageSrc: '/portfolio/cosmetics/mask-hemp.jpg' },
      { label: 'Eye Patch — Collagen Anti-Wrinkles', imageSrc: '/portfolio/cosmetics/eye-patch-collagen.jpg' },
      { label: 'Eye Patch — 24K Gold Anti-Dark Spots', imageSrc: '/portfolio/cosmetics/eye-patch-gold.jpg' },
    ],
  },
];
