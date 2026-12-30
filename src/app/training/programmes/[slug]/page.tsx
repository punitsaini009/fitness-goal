import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, ShieldAlert } from "lucide-react";
import { getProgrammeBySlug, trainingProgrammes } from "@/data/programmes";
import { buildWhatsAppUrl } from "@/data/siteConfig";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FinalCTA } from "@/components/sections/FinalCTA";
import styles from "@/styles/subpages.module.css";

export function generateStaticParams() {
  return trainingProgrammes.map((prog) => ({ slug: prog.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const programme = getProgrammeBySlug(slug);
  if (!programme) return { title: "Programme Not Found" };
  return {
    title: programme.title,
    description: programme.shortDescription,
    alternates: { canonical: `/training/programmes/${programme.slug}` },
  };
}

export default async function ProgrammeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const programme = getProgrammeBySlug(slug);
  if (!programme) notFound();

  return (
    <>
      <PageHero
        eyebrow={`${programme.index} · ${programme.focusTag}`}
        title={programme.title}
        description={programme.shortDescription}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Training", href: "/training" },
          { label: programme.title },
        ]}
        image={programme.image}
        imageAlt={programme.imageAlt}
        actions={
          <Button
            href={buildWhatsAppUrl(programme.whatsappMessage)}
            external
            variant="primary"
            showArrow
          >
            Enquire About This Programme
          </Button>
        }
      />

      <section className="surfaceLight sectionSpace">
        <div className="container">
          <div className={styles.splitGrid}>
            <div className={`${styles.imageFrame} ${styles.imageFrameLight}`}>
              <Image
                src={programme.image}
                alt={programme.imageAlt}
                fill
                sizes="(max-width: 960px) 100vw, 50vw"
                className={styles.coverImage}
              />
            </div>

            <div className={styles.proseStack}>
              <SectionHeading
                eyebrow="Programme Structure"
                title={programme.title}
                tone="light"
              />
              <p className={styles.bodyLight}>{programme.fullDescription}</p>

              <div className={styles.metaBox}>
                <div className={styles.infoCardLight}>
                  <span className={styles.cardIndex}>Intensity</span>
                  <strong>{programme.intensityLevel}</strong>
                </div>
                <div className={styles.infoCardLight}>
                  <span className={styles.cardIndex}>Duration</span>
                  <strong>{programme.durationGuidance}</strong>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.infoCardLight} style={{ marginTop: "2.5rem" }}>
            <span className={styles.cardIndex}>Focus Elements</span>
            <h3 className={styles.cardTitle}>Core Components</h3>
            <ul className={styles.bulletList}>
              {programme.keyElements.map((item) => (
                <li key={item} className={styles.bulletItem}>
                  <Check size={18} className={styles.bulletIcon} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.safetyBox} role="note">
            <ShieldAlert
              size={20}
              style={{ color: "var(--color-red)", flexShrink: 0, marginTop: "0.15rem" }}
              aria-hidden="true"
            />
            <p>
              <strong>Important Safety Note:</strong> {programme.safetyNote}
            </p>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
