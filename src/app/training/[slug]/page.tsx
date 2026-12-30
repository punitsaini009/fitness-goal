import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getServiceBySlug, trainingServices } from "@/data/services";
import { buildWhatsAppUrl } from "@/data/siteConfig";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FinalCTA } from "@/components/sections/FinalCTA";
import styles from "@/styles/subpages.module.css";

export function generateStaticParams() {
  return trainingServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.shortDescription,
    alternates: { canonical: `/training/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <PageHero
        eyebrow={`${service.index} · ${service.category}`}
        title={service.title}
        description={service.shortDescription}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Training", href: "/training" },
          { label: service.title },
        ]}
        image={service.image}
        imageAlt={service.imageAlt}
        actions={
          <Button
            href={buildWhatsAppUrl(service.whatsappMessage)}
            external
            variant="primary"
            showArrow
          >
            Enquire on WhatsApp
          </Button>
        }
      />

      <section className="surfaceLight sectionSpace">
        <div className="container">
          <div className={styles.splitGrid}>
            <div className={`${styles.imageFrame} ${styles.imageFrameLight}`}>
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 960px) 100vw, 50vw"
                className={styles.coverImage}
              />
            </div>
            <div className={styles.proseStack}>
              <SectionHeading
                eyebrow="Overview"
                title={`ABOUT ${service.title}.`}
                tone="light"
              />
              <p className={styles.bodyLight}>{service.fullDescription}</p>
              <div className={styles.chipRow}>
                {service.formatOptions.map((opt) => (
                  <span
                    key={opt}
                    className={styles.chip}
                    style={{
                      backgroundColor: "var(--color-black)",
                      borderColor: "var(--color-black)",
                    }}
                  >
                    {opt}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.cardGrid2}>
            <div className={styles.infoCardLight}>
              <span className={styles.cardIndex}>What&apos;s Included</span>
              <h3 className={styles.cardTitle}>Key Highlights</h3>
              <ul className={styles.bulletList}>
                {service.highlights.map((item) => (
                  <li key={item} className={styles.bulletItem}>
                    <Check size={18} className={styles.bulletIcon} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.infoCardLight}>
              <span className={styles.cardIndex}>Who It Suits</span>
              <h3 className={styles.cardTitle}>Ideal For</h3>
              <ul className={styles.bulletList}>
                {service.idealFor.map((item) => (
                  <li key={item} className={styles.bulletItem}>
                    <Check size={18} className={styles.bulletIcon} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
