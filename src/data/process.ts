import type { ProcessStep } from '../types/portfolio';

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Understanding Requirements',
    description:
      'Clarifying product details, target audience, regulatory guidelines, packaging dimensions, and project goals.',
    iconName: 'MessageSquareText',
  },
  {
    number: '02',
    title: 'Research & Inspiration',
    description:
      'Analyzing category benchmarks, shelf competitors, typography trends, and visual positioning opportunities.',
    iconName: 'Search',
  },
  {
    number: '03',
    title: 'Concept Development',
    description:
      'Exploring visual directions, color systems, hierarchy structures, and layout concepts tailored to the brand.',
    iconName: 'Lightbulb',
  },
  {
    number: '04',
    title: 'Creative Design',
    description:
      'Crafting high-precision artwork, packaging dielines, product mockups, and cohesive campaign visuals.',
    iconName: 'PenTool',
  },
  {
    number: '05',
    title: 'Revisions & Refinement',
    description:
      'Fine-tuning spacing, readability, finishes, and brand consistency based on collaborative feedback.',
    iconName: 'SlidersHorizontal',
  },
  {
    number: '06',
    title: 'Final Delivery',
    description:
      'Delivering print-ready CMYK files, bleed-accurate dielines, editable source files, and optimized digital assets.',
    iconName: 'PackageCheck',
  },
];
