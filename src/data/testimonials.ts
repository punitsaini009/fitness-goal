import type { TestimonialItem } from "@/types";

/**
 * TESTIMONIALS — DEVELOPMENT PLACEHOLDERS ONLY
 * --------------------------------------------
 * Per brand integrity guidelines, NO fake customer reviews are generated.
 * Set `showPublicTestimonials` to `true` only after replacing these slots
 * with genuine, verified client feedback and consent.
 */
export const showPublicTestimonials = false;

export const testimonialPlaceholders: TestimonialItem[] = [
  {
    id: "test-slot-01",
    name: "Client Feedback Slot 01",
    category: "Home Training",
    feedback:
      "Reserved placeholder for a verified GOAL FITNESS client review. Authentic feedback will be published here once confirmed with client permission.",
    photo: null,
    isPlaceholder: true,
  },
  {
    id: "test-slot-02",
    name: "Client Feedback Slot 02",
    category: "Online Training",
    feedback:
      "Reserved placeholder for a genuine online coaching testimonial detailing scheduling flexibility, guidance clarity, and experience.",
    photo: null,
    isPlaceholder: true,
  },
  {
    id: "test-slot-03",
    name: "Client Feedback Slot 03",
    category: "Personal Training",
    feedback:
      "Reserved placeholder for verified one-on-one personal training feedback. No fabricated ratings or names are displayed.",
    photo: null,
    isPlaceholder: true,
  },
];
