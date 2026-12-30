import type { NavItem } from "@/types";

export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Training", href: "/training" },
  { label: "Exercises", href: "/exercises" },
  { label: "Trainers", href: "/trainers" },
  { label: "Pricing", href: "/pricing" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const footerTrainingLinks: NavItem[] = [
  { label: "Home Training", href: "/training/home-training" },
  { label: "Online Training", href: "/training/online-training" },
  { label: "Personal Training", href: "/training/personal-training" },
  { label: "Strength Training", href: "/training/strength-training" },
  { label: "Flexibility Training", href: "/training/flexibility-training" },
  { label: "Group Training", href: "/training/group-training" },
];

export const footerExerciseLinks: NavItem[] = [
  { label: "Kids Fitness (5–12)", href: "/exercises/kids" },
  { label: "Teen Fitness (13–17)", href: "/exercises/teens" },
  { label: "Young Adults (18–35)", href: "/exercises/young-adults" },
  { label: "Adult Fitness (36–59)", href: "/exercises/adults" },
  { label: "Senior Citizens (60+)", href: "/exercises/seniors" },
];

export const legalLinks: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
];
