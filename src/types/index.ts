export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceArea {
  id: string;
  name: string;
  areaLabel: string;
  description: string;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  shortDescription: string;
  siteUrl: string;
  logoPath: string;
  contact: {
    /** Primary WhatsApp number — digits only with country code. */
    whatsappNumber: string;
    whatsappDisplay: string;
    whatsappDefaultMessage: string;
    /** Additional contact number (call only — no WhatsApp link). */
    phoneNumber: string;
    phoneDisplay: string;
    /** Official Instagram profile URL & handle. */
    instagramUrl: string;
    instagramHandle: string;
    /** Official email address. */
    email: string;
    locationPlaceholder: string;
    availabilityPlaceholder: string;
    isPlaceholderContact: boolean;
  };
  location: {
    main: string;
    short: string;
    city: string;
    state: string;
    country: string;
    mapsSearchUrl: string;
    mapsEmbedUrl: string;
  };
  serviceAreas: ServiceArea[];
  social: {
    instagram: string;
    whatsapp: string;
    email: string;
  };
}

export interface TrainingService {
  slug: string;
  index: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  idealFor: string[];
  formatOptions: string[];
  whatsappMessage: string;
}

export interface TrainingProgramme {
  slug: string;
  index: string;
  title: string;
  focusTag: string;
  shortDescription: string;
  fullDescription: string;
  durationGuidance: string;
  intensityLevel: string;
  keyElements: string[];
  safetyNote: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export type ExerciseAgeSlug =
  | "kids"
  | "teens"
  | "young-adults"
  | "adults"
  | "seniors";

export type DifficultyLevel = "Gentle" | "Beginner" | "Moderate" | "Progressive";

export interface ExerciseItem {
  id: string;
  name: string;
  category: ExerciseAgeSlug;
  categoryLabel: string;
  subCategory: string;
  description: string;
  instructions: string[];
  difficulty: DifficultyLevel;
  safetyInfo: string;
  duration?: string;
  equipment?: string;
  image: string;
  imageAlt: string;
  videoPlaceholderUrl?: string;
}

export interface ExerciseAgeCategory {
  slug: ExerciseAgeSlug;
  index: string;
  title: string;
  ageRange: string;
  tagline: string;
  description: string;
  focusAreas: string[];
  safetyGuidance: string;
  image: string;
  imageAlt: string;
  theme: "light" | "dark" | "red";
}

export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  specialisation: string[];
  experience: string;
  bio: string;
  certificationsPlaceholder: string;
  image: string | null;
  imageAlt: string;
  instagramUrl?: string;
  whatsappMessage: string;
  isPlaceholder: boolean;
}

export interface PricingPackage {
  id: string;
  name: string;
  badge?: string;
  featured?: boolean;
  pricePlaceholder: string;
  billingNote: string;
  duration: string;
  shortDescription: string;
  features: string[];
  channelNote: string;
  whatsappMessage: string;
  isPlaceholder: boolean;
}

export type GalleryCategory =
  | "All"
  | "Home Training"
  | "Fitness Activities"
  | "Personal Training"
  | "Exercise Demonstrations"
  | "Training Environment";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  description: string;
  image: string;
  imageAlt: string;
  span?: "wide" | "tall" | "normal";
  mediaType?: "image" | "video";
  videoUrl?: string;
}

export interface OwnerMediaRecord {
  id: string;
  title: string;
  description: string;
  category: Exclude<GalleryCategory, "All">;
  media_type: "image" | "video";
  storage_bucket: string;
  storage_path: string | null;
  /** Dynamically generated short-lived signed URL (never stored in DB). */
  signed_url?: string | null;
  format: string | null;
  bytes: number | null;
  width: number | null;
  height: number | null;
  duration: number | null;
  is_published: boolean;
  uploaded_by: string;
  created_at: string;
  updated_at: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  category: string;
  feedback: string;
  rating?: number;
  photo?: string | null;
  isPlaceholder: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
}

export interface BenefitItem {
  id: string;
  icon: "calendar" | "home" | "target" | "layers" | "message" | "trending";
  title: string;
  description: string;
}
