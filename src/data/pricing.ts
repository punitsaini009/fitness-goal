import type { PricingPackage } from "@/types";

/**
 * PRICING & PACKAGES — EDITABLE PLACEHOLDER VALUES
 * ------------------------------------------------
 * Actual rates have NOT been invented. Update `pricePlaceholder`,
 * `duration`, and `features` once confirmed by GOAL FITNESS.
 */
export const pricingPackages: PricingPackage[] = [
  {
    id: "home-training-pkg",
    name: "Home Training",
    pricePlaceholder: "₹ — Placeholder",
    billingNote: "Editable rate pending confirmation",
    duration: "Flexible weekly schedule",
    shortDescription:
      "Guided in-home workouts adapted to your available space, comfort, and equipment.",
    features: [
      "Sessions conducted at your home",
      "Minimal or bodyweight equipment setup",
      "Form cues and pacing guidance",
      "Direct WhatsApp scheduling support",
    ],
    channelNote: "Exact fees confirmed via WhatsApp",
    whatsappMessage:
      "Hello GOAL FITNESS, could you share current pricing for Home Training?",
    isPlaceholder: true,
  },
  {
    id: "personal-training-pkg",
    name: "Personal Training",
    badge: "1-on-1 Focus",
    featured: true,
    pricePlaceholder: "₹ — Placeholder",
    billingNote: "Editable rate pending confirmation",
    duration: "Per session or monthly block",
    shortDescription:
      "Dedicated individual attention centred on technique, consistency, and your personal fitness goals.",
    features: [
      "One-on-one coaching attention",
      "Adapted exercise selection & progression",
      "Movement preparation and cooldown flow",
      "Direct communication via WhatsApp & Email",
    ],
    channelNote: "Exact fees confirmed via WhatsApp",
    whatsappMessage:
      "Hello GOAL FITNESS, could you share current pricing for Personal Training?",
    isPlaceholder: true,
  },
  {
    id: "online-training-pkg",
    name: "Online Training",
    pricePlaceholder: "₹ — Placeholder",
    billingNote: "Editable rate pending confirmation",
    duration: "Remote live or guided plan",
    shortDescription:
      "Train from anywhere with remote sessions and structured check-ins to stay consistent.",
    features: [
      "Live remote coaching option",
      "Home or travel-friendly exercise plans",
      "Flexible session timing options",
      "Ongoing WhatsApp check-ins",
    ],
    channelNote: "Exact fees confirmed via WhatsApp",
    whatsappMessage:
      "Hello GOAL FITNESS, could you share current pricing for Online Training?",
    isPlaceholder: true,
  },
  {
    id: "monthly-programme-pkg",
    name: "Monthly Programme",
    pricePlaceholder: "₹ — Placeholder",
    billingNote: "Editable rate pending confirmation",
    duration: "4-week structured cycle",
    shortDescription:
      "A consistent monthly rhythm combining planned weekly sessions and clear movement progression.",
    features: [
      "Organised monthly training calendar",
      "Balanced mix of strength & mobility",
      "Progress check-in discussion",
      "Simple adjustments based on feedback",
    ],
    channelNote: "Exact fees confirmed via WhatsApp",
    whatsappMessage:
      "Hello GOAL FITNESS, could you share details and pricing for the Monthly Programme?",
    isPlaceholder: true,
  },
  {
    id: "custom-training-pkg",
    name: "Custom Training",
    pricePlaceholder: "Custom Quote",
    billingNote: "Tailored after direct discussion",
    duration: "Defined around your goals",
    shortDescription:
      "Flexible setup for families, small groups, mixed online/home schedules, or specific requirements.",
    features: [
      "Family or small-group options",
      "Hybrid home and online flexibility",
      "Custom session length and frequency",
      "Direct quote after goal discussion",
    ],
    channelNote: "Discuss your requirements on WhatsApp",
    whatsappMessage:
      "Hello GOAL FITNESS, I would like to discuss a Custom Training package.",
    isPlaceholder: true,
  },
];
