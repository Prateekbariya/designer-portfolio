export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  meta: string;
  source: string;
  rating: number;
}

export const GOOGLE_REVIEW_URL = 'https://g.page/r/Cd1acb8pUIrSEAE/review';

/**
 * Verified Google Reviews for Master Creative Designer
 * Exact client reviews from Google Business Profile.
 */
export const testimonials: TestimonialItem[] = [
  {
    id: 'gr-01',
    quote:
      'A professional team who made the perfect design in the first try itself. They are very reliable, fast and good in communication and responses. All the best.',
    clientName: 'BHAVNEET SINGH',
    meta: 'Google Review · 5.0 Rated',
    source: 'Google',
    rating: 5,
  },
  {
    id: 'gr-02',
    quote: 'Very good service in terms of time as well as communication.',
    clientName: 'Govind Pahadiya',
    meta: 'Google Review · 28 Mar 2025',
    source: 'Google',
    rating: 5,
  },
];
