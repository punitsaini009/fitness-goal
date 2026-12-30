import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { GallerySection } from "@/components/sections/GallerySection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore fitness photography spanning Home Training, Fitness Activities, Personal Training, Exercise Demonstrations, and Training Environments.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Fitness Gallery"
        title="MOVEMENT IN FOCUS."
        description="Browse curated visuals by category and tap any frame to open the fullscreen lightbox viewer. Replace or add real GOAL FITNESS session images easily in src/data/gallery.ts."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
        image="/images/hero/hero-athlete.jpg"
        imageAlt="Dynamic athletic training photograph"
      />

      <GallerySection compactHeader />
      <FinalCTA />
    </>
  );
}
