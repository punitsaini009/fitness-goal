import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, ShieldAlert } from "lucide-react";
import {
  exerciseCategories,
  getExerciseCategory,
  getExercisesByCategory,
} from "@/data/exercises";
import { buildWhatsAppUrl } from "@/data/siteConfig";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ExerciseExplorer } from "@/components/sections/ExerciseExplorer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import styles from "@/styles/subpages.module.css";

export function generateStaticParams() {
  return exerciseCategories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const info = getExerciseCategory(category);
  if (!info) return { title: "Category Not Found" };
  return {
    title: `${info.title} (${info.ageRange})`,
    description: info.description,
    alternates: { canonical: `/exercises/${info.slug}` },
  };
}

export default async function ExerciseCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const info = getExerciseCategory(category);
  if (!info) notFound();

  const items = getExercisesByCategory(info.slug);

  return (
    <>
      <PageHero
        eyebrow={`${info.index} · ${info.ageRange}`}
        title={info.title}
        description={info.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Exercises", href: "/exercises" },
          { label: info.title },
        ]}
        image={info.image}
        imageAlt={info.imageAlt}
        actions={
          <Button
            href={buildWhatsAppUrl(
              `Hello GOAL FITNESS, I would like to ask about ${info.title} (${info.ageRange}) training guidance.`
            )}
            external
            variant="primary"
            showArrow
          >
            Ask About {info.title}
          </Button>
        }
      />

      <section className="surfaceCharcoal sectionSpaceSm">
        <div className="container">
          <div className={styles.cardGrid2} style={{ marginTop: 0 }}>
            <div className={styles.infoCardDark}>
              <span className={styles.cardIndex}>Focus Areas</span>
              <ul className={styles.bulletList}>
                {info.focusAreas.map((area) => (
                  <li key={area} className={styles.bulletItem}>
                    <Check size={17} className={styles.bulletIcon} aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.infoCardDark}>
              <span className={styles.cardIndex}>Safety Guidance</span>
              <p className={styles.bodyDark} style={{ fontSize: "0.95rem" }}>
                {info.safetyGuidance}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="surfaceLight sectionSpace">
        <div className="container">
          <div style={{ marginBottom: "1.75rem" }}>
            <Link
              href="/exercises"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.45rem",
                fontFamily: "var(--font-display)",
                fontSize: "0.86rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--color-black)",
              }}
            >
              <ArrowLeft size={16} aria-hidden="true" /> All Age Categories
            </Link>
          </div>

          <SectionHeading
            eyebrow={info.ageRange}
            title={`${info.title} EXERCISES.`}
            description="Expand any exercise below to read step-by-step instructions, equipment notes, and safety guidance."
            tone="light"
          />

          <div style={{ marginTop: "2.25rem" }}>
            <ExerciseExplorer items={items} showCategoryFilter={false} />
          </div>

          <div className={styles.safetyBox} role="note">
            <ShieldAlert
              size={20}
              style={{ color: "var(--color-red)", flexShrink: 0, marginTop: "0.15rem" }}
              aria-hidden="true"
            />
            <p>
              <strong>Reminder:</strong> Always work within a comfortable,
              pain-free range of motion and seek appropriate professional
              guidance when unsure whether an activity is right for you.
            </p>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
