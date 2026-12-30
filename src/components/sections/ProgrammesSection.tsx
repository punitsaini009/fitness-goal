"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { trainingProgrammes } from "@/data/programmes";
import { buildWhatsAppUrl } from "@/data/siteConfig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import styles from "./ProgrammesSection.module.css";

export function ProgrammesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const active = trainingProgrammes[activeIndex];

  return (
    <section className="surfaceCharcoal sectionSpace" id="programmes">
      <div className="container">
        <SectionHeading
          eyebrow="Training Programmes"
          title="STRUCTURED AROUND REAL GOALS."
          description="Select any programme below to preview its focus, pacing, and key elements—no medical promises, just practical structure."
          tone="dark"
        />

        <div className={styles.layout}>
          <div className={styles.list} role="tablist" aria-label="Training programmes">
            {trainingProgrammes.map((programme, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div key={programme.slug} className={styles.row}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.rowBtn} ${isActive ? styles.rowActive : ""}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <span className={styles.rowLeft}>
                      <span className={styles.rowIndex}>{programme.index}</span>
                      <span className={styles.rowTitle}>{programme.title}</span>
                    </span>
                    <span className={styles.rowTag}>{programme.focusTag}</span>
                  </button>
                </div>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              role="tabpanel"
              className={styles.previewCard}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={styles.previewImageWrap}>
                <Image
                  src={active.image}
                  alt={active.imageAlt}
                  fill
                  sizes="(max-width: 960px) 100vw, 48vw"
                  className={styles.previewImage}
                />
              </div>
              <div className={styles.previewBody}>
                <div className={styles.metaRow}>
                  <span className={styles.metaChip}>{active.focusTag}</span>
                  <span className={styles.metaChip}>{active.intensityLevel}</span>
                </div>
                <h3 className={styles.previewTitle}>{active.title}</h3>
                <p className={styles.previewDesc}>{active.fullDescription}</p>
                <div className={styles.previewActions}>
                  <Button
                    href={`/training/programmes/${active.slug}`}
                    variant="light"
                    compact
                    showArrow
                  >
                    Programme Details
                  </Button>
                  <Button
                    href={buildWhatsAppUrl(active.whatsappMessage)}
                    external
                    variant="primary"
                    compact
                  >
                    Enquire Now
                  </Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
