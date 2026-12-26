export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  roleCompany: string;
  projectType: string;
  rating: number;
}

/**
 * Editable Client Testimonials
 * Replace each bracketed placeholder with real client feedback when ready.
 */
export const testimonials: TestimonialItem[] = [
  {
    id: 't-01',
    quote:
      '[Add real client feedback here — e.g. how the pharmaceutical packaging design improved shelf clarity and print accuracy.]',
    clientName: '[Client Name]',
    roleCompany: '[Role, Pharmaceutical Company]',
    projectType: 'Pharma Packaging',
    rating: 5,
  },
  {
    id: 't-02',
    quote:
      '[Add real client feedback here — e.g. experience working on nutraceutical labels, FMCG pouches, or product branding.]',
    clientName: '[Client Name]',
    roleCompany: '[Founder, Nutraceutical / FMCG Brand]',
    projectType: 'Product Packaging',
    rating: 5,
  },
  {
    id: 't-03',
    quote:
      '[Add real client feedback here — e.g. impact of social media creatives, carousels, or promotional campaigns.]',
    clientName: '[Client Name]',
    roleCompany: '[Marketing Head, Cosmetic Brand]',
    projectType: 'Social Media & Branding',
    rating: 5,
  },
];
