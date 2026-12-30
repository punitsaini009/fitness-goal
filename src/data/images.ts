/**
 * CENTRAL IMAGE CONFIGURATION
 * ---------------------------
 * Single source of truth for hero sequence frames, service photography,
 * age-wise exercise category visuals, and key section backgrounds.
 * Replacing any image here updates every referencing component automatically.
 */

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  label: string;
  objectPosition?: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: "hero-01",
    src: "/images/hero/hero-01.jpg",
    alt: "Powerful athletic portrait training intensely with heavy battle ropes",
    label: "01 — Athletic Performance",
    objectPosition: "72% 28%",
  },
  {
    id: "hero-02",
    src: "/images/hero/hero-02.jpg",
    alt: "Athlete performing a focused dumbbell shoulder press in a modern home studio",
    label: "02 — Home Workout Training",
    objectPosition: "68% 26%",
  },
  {
    id: "hero-03",
    src: "/images/hero/hero-03.jpg",
    alt: "Personal trainer guiding an athlete during a focused one-on-one coaching session",
    label: "03 — Personal Coaching",
    objectPosition: "68% 24%",
  },
  {
    id: "hero-04",
    src: "/images/hero/hero-04.jpg",
    alt: "Athlete preparing for a barbell deadlift inside a dark concrete strength studio",
    label: "04 — Strength & Functional",
    objectPosition: "68% 30%",
  },
  {
    id: "hero-05",
    src: "/images/hero/hero-05.jpg",
    alt: "Dynamic mid-motion athletic movement captured under dramatic studio rim lighting",
    label: "05 — Dynamic Movement",
    objectPosition: "68% 28%",
  },
  {
    id: "hero-06",
    src: "/images/hero/hero-06.jpg",
    alt: "Calm athletic lifestyle moment in a dark modern fitness environment",
    label: "06 — Athletic Lifestyle",
    objectPosition: "68% 26%",
  },
];

export const sectionBackgrounds = {
  about: "/images/training/home-training/home-01.jpg",
  finalCta: "/images/hero/hero-06.jpg",
} as const;
