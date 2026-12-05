export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company?: string;
}

/**
 * Add real verified client testimonials here when available.
 * Never fabricate quotes—when empty, the Testimonials section displays a clean placeholder.
 */
export const testimonials: Testimonial[] = [];

