import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trainingServices } from "@/data/services";
import { trainingProgrammes } from "@/data/programmes";
import { buildWhatsAppUrl } from "@/data/siteConfig";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FinalCTA } from "@/components/sections/FinalCTA";
import styles from "@/styles/subpages.module.css";

export const metadata: Metadata = {
  title: "Training Services & Programmes",
  description:
    "Explore Home Training, Online Training, Personal Training, Strength, Flexibility, and Group Training programmes with GOAL FITNESS.",
  alternates: { canonical: "/training" },
};

export default function TrainingPage() {
  return (
    <>
      <PageHero
        eyebrow="Training"
        title="SERVICES & PROGRAMMES."
        description="Choose how you prefer to train—in-home, online, one-on-one, or in small groups—with structured options adapted to your comfort level."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Training" }]}
        image="/images/training/personal-training.jpg"
        imageAlt="Personal coaching session at GOAL FITNESS"
        actions={
          <Button href={buildWhatsAppUrl()} external variant="primary" showArrow>
            Discuss Your Goal
          </Button>
        }
      />

      <section className="surfaceBlack sectionSpace">
        <div className="container">
          <SectionHeading
            eyebrow="Six Core Services"
            title="TRAINING THAT FITS YOUR LIFESTYLE."
            tone="dark"
          />
          <div className={styles.cardGrid3}>
            {trainingServices.map((service) => (
              <Link
                key={service.slug}
                href={`/training/${service.slug}`}
                className={styles.serviceCard}
              >
                <div className={styles.serviceMedia}>
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 960px) 100vw, 33vw"
                    className={styles.coverImage}
                  />
                </div>
                <div className={styles.serviceBody}>
                  <span className={styles.cardIndex}>
                    {service.index} · {service.category}
                  </span>
                  <h2 className={styles.cardTitle}>{service.title}</h2>
                  <p className={styles.bodyDark} style={{ fontSize: "0.94rem" }}>
                    {service.shortDescription}
                  </p>
                  <span
                    style={{
                      marginTop: "auto",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.45rem",
                      fontFamily: "var(--font-display)",
                      fontSize: "0.85rem",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "var(--color-red)",
                    }}
                  >
                    Explore Service <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="surfaceLight sectionSpace">
        <div className="container">
          <SectionHeading
            eyebrow="Training Programmes"
            title="FOCUSED PROGRAMME PATHWAYS."
            description="Practical pathways designed without exaggerated promises or extreme demands."
            tone="light"
          />
          <div className={styles.cardGrid3}>
            {trainingProgrammes.map((prog) => (
              <Link
                key={prog.slug}
                href={`/training/programmes/${prog.slug}`}
                className={styles.infoCardLight}
              >
                <span className={styles.cardIndex}>
                  {prog.index} · {prog.focusTag}
                </span>
                <h3 className={styles.cardTitle} style={{ color: "var(--color-black)" }}>
                  {prog.title}
                </h3>
                <p className={styles.bodyLight} style={{ fontSize: "0.94rem" }}>
                  {prog.shortDescription}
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
                    color: "var(--color-black)",
                  }}
                >
                  Programme Details <ArrowRight size={15} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
