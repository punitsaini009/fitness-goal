import type { SiteConfig } from "@/types";

/**
 * CENTRAL BRAND CONFIGURATION
 * ---------------------------
 * Single source of truth for brand identity, logo path, favicon,
 * location, service areas, Google Maps, and ALL official contact channels.
 * Do NOT hardcode contact details inside individual components.
 */
export const siteConfig: SiteConfig & { faviconPath: string } = {
  brandName: "GOAL FITNESS",
  tagline: "HOME TRAINING & FREELANCING",
  shortDescription:
    "Home training, personal guidance, online sessions, and structured exercise resources serving Vaishali Nagar, Jaipur and nearby neighbourhoods.",
  siteUrl: "https://goalfitness.example.com", // [PLACEHOLDER] Replace with deployed Vercel domain
  /**
   * Original GOAL FITNESS white logo (lossless transparent PNG converted
   * directly from the original supplied artwork — zero redesign or distortion).
   */
  logoPath: "/images/goal-fitness-logo-white.png",
  faviconPath: "/images/goal-fitness-icon.png",
  contact: {
    // Primary verified WhatsApp number (connected to all WhatsApp buttons & CTAs)
    whatsappNumber: "916376203794",
    whatsappDisplay: "+91 63762 03794",
    whatsappDefaultMessage:
      "Hello GOAL FITNESS, I would like to know more about your fitness training programmes.",
    // Additional verified contact number (CALL ONLY — do NOT link to WhatsApp)
    phoneNumber: "+918005628805",
    phoneDisplay: "+91 80056 28805",
    // Official verified Instagram profile
    instagramUrl: "https://www.instagram.com/goal_fitness_vaishalinagar/",
    instagramHandle: "@goal_fitness_vaishalinagar",
    // Official verified Email address
    email: "goalfitness1111@gmail.com",
    locationPlaceholder: "Vaishali Nagar, Jaipur, Rajasthan, India",
    availabilityPlaceholder: "Training hours — Pending owner confirmation",
    isPlaceholderContact: false,
  },
  location: {
    main: "Vaishali Nagar, Jaipur, Rajasthan, India",
    short: "Vaishali Nagar, Jaipur",
    city: "Jaipur",
    state: "Rajasthan",
    country: "India",
    mapsSearchUrl:
      "https://www.google.com/maps/search/?api=1&query=Vaishali+Nagar+Jaipur+Rajasthan",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Vaishali+Nagar+Jaipur+Rajasthan&t=&z=14&ie=UTF8&iwloc=&output=embed",
  },
  serviceAreas: [
    {
      id: "rangoli-vaishali-nagar",
      name: "Rangoli, Vaishali Nagar, Jaipur",
      areaLabel: "Jaipur • Rajasthan",
      description:
        "Convenient home training and personal fitness guidance for residents in Rangoli and central Vaishali Nagar.",
    },
    {
      id: "gandhi-path",
      name: "Gandhi Path, Jaipur",
      areaLabel: "Jaipur • Rajasthan",
      description:
        "Flexible in-home sessions and structured training programmes available across Gandhi Path neighbourhoods.",
    },
    {
      id: "chitrakoot",
      name: "Chitrakoot, Jaipur",
      areaLabel: "Jaipur • Rajasthan",
      description:
        "Personal training, strength, mobility, and beginner-friendly fitness options serving Chitrakoot, Jaipur.",
    },
  ],
  social: {
    instagram: "https://www.instagram.com/goal_fitness_vaishalinagar/",
    whatsapp: "https://wa.me/916376203794",
    email: "mailto:goalfitness1111@gmail.com",
  },
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage ?? siteConfig.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${message}`;
}

export function buildPhoneUrl(): string {
  return `tel:${siteConfig.contact.phoneNumber}`;
}

export function buildMailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${siteConfig.contact.email}${query ? `?${query}` : ""}`;
}
