import type { GalleryCategory, GalleryItem } from "@/types";

export const galleryCategories: GalleryCategory[] = [
  "All",
  "Home Training",
  "Fitness Activities",
  "Personal Training",
  "Exercise Demonstrations",
  "Training Environment",
];

/**
 * Curated visual showcase using 10 unique, watermark-free AI-generated photographs.
 * Replace or append real GOAL FITNESS session photographs inside /public/images/gallery/
 * and update this array anytime.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: "gal-01",
    title: "Battle Rope Conditioning",
    category: "Fitness Activities",
    description:
      "High-energy conditioning focused on athletic posture, rhythm, and full-body effort.",
    image: "/images/hero/hero-01.jpg",
    imageAlt: "Athlete performing battle rope conditioning under dramatic lighting",
    span: "wide",
  },
  {
    id: "gal-02",
    title: "1-on-1 Coaching Precision",
    category: "Personal Training",
    description:
      "Dedicated coaching cues helping maintain clean shoulder press form and control.",
    image: "/images/hero/hero-03.jpg",
    imageAlt: "Personal trainer guiding an athlete through seated dumbbell shoulder presses",
    span: "normal",
  },
  {
    id: "gal-03",
    title: "Home Dumbbell Session",
    category: "Home Training",
    description:
      "Focused home workout featuring standing dumbbell presses in a calm modern interior.",
    image: "/images/hero/hero-02.jpg",
    imageAlt: "Athlete performing standing dumbbell shoulder presses inside a modern home space",
    span: "normal",
  },
  {
    id: "gal-04",
    title: "Remote Online Coaching",
    category: "Home Training",
    description:
      "Guided bodyweight lunges at home following a live remote video coaching session.",
    image: "/images/training/online-training/online-01.jpg",
    imageAlt: "Adult following an online fitness coaching session on a laptop at home",
    span: "normal",
  },
  {
    id: "gal-05",
    title: "Barbell Strength Focus",
    category: "Exercise Demonstrations",
    description:
      "Controlled deadlift setup inside an obsidian concrete strength environment.",
    image: "/images/hero/hero-04.jpg",
    imageAlt: "Athlete gripping a chalked barbell ready to deadlift in a dark gym",
    span: "wide",
  },
  {
    id: "gal-06",
    title: "Dynamic Plyometric Jump",
    category: "Fitness Activities",
    description:
      "Explosive mid-motion athletic box jump highlighting balance and coordination.",
    image: "/images/hero/hero-05.jpg",
    imageAlt: "Athletic sprinter captured mid-air performing a box jump",
    span: "normal",
  },
  {
    id: "gal-07",
    title: "Thoracic & Hip Mobility",
    category: "Exercise Demonstrations",
    description:
      "Controlled lunge rotation encouraging comfortable joint range and upper-back ease.",
    image: "/images/training/flexibility-training/flexibility-01.jpg",
    imageAlt: "Athlete demonstrating a deep hip lunge and thoracic reach stretch",
    span: "normal",
  },
  {
    id: "gal-08",
    title: "Play-Based Kids Agility",
    category: "Fitness Activities",
    description:
      "Joyful hopping and balance drills designed to keep young movers active and engaged.",
    image: "/images/exercises/kids-fitness.jpg",
    imageAlt: "Children hopping playfully through floor agility rings",
    span: "normal",
  },
  {
    id: "gal-09",
    title: "Chair-Supported Mobility",
    category: "Exercise Demonstrations",
    description:
      "Accessible, gentle seated arm raises ideal for comfortable home-based routines.",
    image: "/images/exercises/senior-fitness.jpg",
    imageAlt: "Senior adult performing gentle seated arm raises on a wooden chair",
    span: "normal",
  },
  {
    id: "gal-10",
    title: "Calm Post-Session Recovery",
    category: "Training Environment",
    description:
      "Quiet dark concrete studio moment after completing a focused training session.",
    image: "/images/hero/hero-06.jpg",
    imageAlt: "Athlete resting calmly with a towel and water bottle inside a dark studio",
    span: "wide",
  },
];
