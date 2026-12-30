import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trainingServices } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./ServicesSection.module.css";

const spanPattern = [
  styles.span7,
  styles.span5,
  styles.span4,
  styles.span4,
  styles.span4,
  styles.span12,
];

export function ServicesSection() {
  return (
    <section className="surfaceBlack sectionSpace" id="services">
      <div className="container">
        <div className={styles.headerRow}>
          <SectionHeading
            eyebrow="Training Services"
            title="TRAINING THAT FITS YOUR LIFESTYLE."
            description="Six flexible ways to train—from home and online sessions to focused personal and small-group coaching."
            tone="dark"
          />
          <Button href="/training" variant="outlineLight" showArrow>
            View All Services
          </Button>
        </div>

        <div className={styles.bento}>
          {trainingServices.map((service, idx) => {
            const spanClass = spanPattern[idx] ?? styles.span4;

            return (
              <Reveal
                key={service.slug}
                delay={idx * 0.05}
                className={spanClass}
              >
                <Link
                  href={`/training/${service.slug}`}
                  className={styles.card}
                  style={{ height: "100%" }}
                >
                  <div className={styles.mediaWrap}>
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes={
                        idx === 0 || idx === 5
                          ? "(max-width: 680px) 100vw, 60vw"
                          : "(max-width: 680px) 100vw, 40vw"
                      }
                      className={styles.image}
                    />
                  </div>
                  <div className={styles.scrim} aria-hidden="true" />
                  <span className={styles.indexBadge}>{service.index}</span>

                  <div className={styles.cardBody}>
                    <span className={styles.category}>{service.category}</span>
                    <h3 className={styles.title}>{service.title}</h3>
                    <p className={styles.desc}>{service.shortDescription}</p>
                    <span className={styles.linkLine}>
                      Explore More
                      <span className={styles.arrow} aria-hidden="true">
                        <ArrowRight size={16} />
                      </span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
