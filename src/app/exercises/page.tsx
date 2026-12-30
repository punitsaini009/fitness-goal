import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { exerciseCategories, exercises } from "@/data/exercises";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExerciseExplorer } from "@/components/sections/ExerciseExplorer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import styles from "@/styles/subpages.module.css";

export const metadata: Metadata = {
  title: "Age-Wise Exercise Library",
  description:
    "Browse organised fitness exercises across five age categories: Kids (5–12), Teens (13–17), Young Adults (18–35), Adults (36–59), and Senior Citizens (60+).",
  alternates: { canonical: "/exercises" },
};

export default function ExercisesPage() {
  return (
    <>
      <PageHero
        eyebrow="Exercise Library"
        title="AGE-WISE MOVEMENT GUIDES."
        description="Explore five organised categories—from play-based children's activities to gentle chair-supported routines for senior citizens—complete with instructions, difficulty labels, and safety notes."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Exercises" }]}
        image="/images/training/flexibility-training.jpg"
        imageAlt="Athlete practising controlled mobility lunge on a mat"
      />

      <section className="surfaceBlack sectionSpace">
        <div className="container">
          <SectionHeading
            eyebrow="Browse By Age Group"
            title="FIVE DEDICATED CATEGORIES."
            tone="dark"
          />
          <div className={styles.cardGrid3}>
            {exerciseCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/exercises/${cat.slug}`}
                className={styles.serviceCard}
              >
                <div className={styles.serviceMedia}>
                  <Image
                    src={cat.image}
                    alt={cat.imageAlt}
                    fill
                    sizes="(max-width: 960px) 100vw, 33vw"
                    className={styles.coverImage}
                  />
                </div>
                <div className={styles.serviceBody}>
                  <span className={styles.cardIndex}>
                    {cat.index} · {cat.ageRange}
                  </span>
                  <h2 className={styles.cardTitle}>{cat.title}</h2>
                  <p className={styles.bodyDark} style={{ fontSize: "0.92rem" }}>
                    {cat.tagline}
                  </p>
                  <span
                    style={{
                      marginTop: "auto",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.45rem",
                      fontFamily: "var(--font-display)",
                      fontSize: "0.84rem",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "var(--color-red)",
                    }}
                  >
                    Open Category <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="surfaceLight sectionSpace" id="browse-all">
        <div className="container">
          <SectionHeading
            eyebrow="Search & Filter"
            title="EXPLORE ALL EXERCISES."
            description="Search by movement name, category, or difficulty and expand any card for step-by-step instructions and safety information."
            tone="light"
          />
          <div style={{ marginTop: "2.25rem" }}>
            <ExerciseExplorer items={exercises} />
          </div>

          <div className={styles.safetyBox} role="note">
            <ShieldAlert
              size={20}
              style={{ color: "var(--color-red)", flexShrink: 0, marginTop: "0.15rem" }}
              aria-hidden="true"
            />
            <p>
              <strong>Important Safety Information:</strong> Age categories are
              intended purely as an organisational guide—not medical treatment or
              a guarantee that every exercise suits every person. Keep kids and
              teen routines age-appropriate and avoid extreme training. Senior
              citizens and anyone with health conditions or movement limitations
              should seek qualified professional guidance before starting
              unfamiliar activities.
            </p>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
