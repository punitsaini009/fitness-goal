import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { TrainersSection } from "@/components/sections/TrainersSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import styles from "@/styles/subpages.module.css";

export const metadata: Metadata = {
  title: "Trainers",
  description:
    "Trainer profiles for GOAL FITNESS. Currently showing clearly marked placeholders until verified coach information is provided.",
  alternates: { canonical: "/trainers" },
};

export default function TrainersPage() {
  return (
    <>
      <PageHero
        eyebrow="Meet Our Trainers"
        title="COACHING PROFILES."
        description="We never publish invented names, fake certifications, or fabricated experience. Replace the centralised data in src/data/trainers.ts with verified trainer profiles when ready."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Trainers" }]}
        image="/images/training/personal-training.jpg"
        imageAlt="Fitness coach providing posture guidance in studio"
      />

      <TrainersSection />

      <section className="surfaceLight sectionSpaceSm">
        <div className="container">
          <div className={styles.infoCardLight}>
            <span className="placeholderNotice">Owner Action Required</span>
            <h2 className={styles.cardTitle}>
              Ready to Add Real Trainer Details?
            </h2>
            <p className={styles.bodyLight}>
              Place portrait photos inside <code>public/images/trainers/</code>{" "}
              and update the entries in <code>src/data/trainers.ts</code> with
              each coach&apos;s verified name, biography, specialisation,
              experience, certifications, and social link.
            </p>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
