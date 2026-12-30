import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { exerciseCategories } from "@/data/exercises";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./ExerciseLibrary.module.css";

export function ExerciseLibrary() {
  return (
    <section className="surfaceWhite sectionSpace" id="exercises">
      <div className="container">
        <div className={styles.headerRow}>
          <SectionHeading
            eyebrow="Age-Wise Exercise Library"
            title="MOVEMENT FOR EVERY STAGE OF LIFE."
            description="Browse five dedicated age categories—from play-based kids activities to gentle chair-supported routines for seniors."
            tone="light"
          />
          <Button href="/exercises" variant="dark" showArrow>
            Open Exercise Library
          </Button>
        </div>

        <div className={styles.grid}>
          {exerciseCategories.map((cat, idx) => (
            <Reveal key={cat.slug} delay={idx * 0.05}>
              <Link href={`/exercises/${cat.slug}`} className={styles.card}>
                <Image
                  src={cat.image}
                  alt={cat.imageAlt}
                  fill
                  sizes="(max-width: 480px) 100vw, (max-width: 720px) 50vw, (max-width: 1180px) 33vw, 20vw"
                  className={styles.image}
                />
                <div className={styles.scrim} aria-hidden="true" />
                <span className={styles.ageBadge}>{cat.ageRange}</span>
                <div className={styles.body}>
                  <h3 className={styles.title}>{cat.title}</h3>
                  <p className={styles.tagline}>{cat.tagline}</p>
                  <span className={styles.explore}>
                    Explore Exercises <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className={styles.safetyBanner} role="note">
          <ShieldAlert size={20} className={styles.safetyIcon} aria-hidden="true" />
          <p>
            <strong>Safety Note:</strong> Age categories are an organisational
            guide only and not medical advice or a guarantee that every exercise
            suits every individual. Children and teens should stay within
            age-appropriate play and beginner mechanics; senior citizens and
            anyone with health conditions or movement limitations should seek
            appropriate professional guidance before trying unfamiliar activities.
          </p>
        </div>
      </div>
    </section>
  );
}
