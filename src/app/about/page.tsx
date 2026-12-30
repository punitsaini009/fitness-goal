import type { Metadata } from "next";
import Image from "next/image";
import { brandValues } from "@/data/homepage";
import { buildWhatsAppUrl } from "@/data/siteConfig";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FinalCTA } from "@/components/sections/FinalCTA";
import styles from "@/styles/subpages.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover the philosophy, home training approach, and values behind GOAL FITNESS — Home Training & Freelancing.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About GOAL FITNESS"
        title="BUILT AROUND REAL LIVES."
        description="Home training, freelance personal guidance, and accessible fitness education designed to help people move consistently without unnecessary complexity."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        image="/images/exercises/adult-fitness.jpg"
        imageAlt="Calm home fitness studio training environment"
        actions={
          <Button href={buildWhatsAppUrl()} external variant="primary" showArrow>
            Connect on WhatsApp
          </Button>
        }
      />

      <section className="surfaceLight sectionSpace">
        <div className="container">
          <div className={styles.splitGrid}>
            <div className={`${styles.imageFrame} ${styles.imageFrameLight}`}>
              <Image
                src="/images/training/personal-training.jpg"
                alt="One-on-one coaching precision inside a dark boutique studio"
                fill
                sizes="(max-width: 960px) 100vw, 50vw"
                className={styles.coverImage}
              />
            </div>
            <div className={styles.proseStack}>
              <SectionHeading
                eyebrow="Our Philosophy"
                title="SIMPLE, SUSTAINABLE, HUMAN."
                tone="light"
              />
              <p className={styles.bodyLight}>
                GOAL FITNESS operates around a straightforward idea: fitness
                should adapt to your home, schedule, and starting point—never
                the other way around.
              </p>
              <p className={styles.bodyLight}>
                Rather than publishing invented history, exaggerated claims, or
                generic cookie-cutter programmes, we focus on clear exercise
                guidance, adaptable training options, honest safety notes, and
                direct personal communication via WhatsApp, Instagram, and Email.
              </p>
              <div style={{ paddingTop: "0.5rem" }}>
                <Button href="/training" variant="dark" showArrow>
                  Explore Training Options
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="surfaceCharcoal sectionSpace">
        <div className="container">
          <SectionHeading
            eyebrow="Brand Values"
            title="HOW WE APPROACH EVERY SESSION."
            tone="dark"
          />
          <div className={styles.cardGrid2}>
            {brandValues.map((val) => (
              <div key={val.index} className={styles.infoCardDark}>
                <span className={styles.cardIndex}>{val.index}</span>
                <h3 className={styles.cardTitle}>{val.title}</h3>
                <p className={styles.bodyDark}>{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
