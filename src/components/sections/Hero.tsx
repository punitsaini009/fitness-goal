"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { heroMarqueeItems } from "@/data/homepage";
import { heroSlides } from "@/data/images";
import { buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";
import { Button } from "@/components/ui/Button";
import styles from "./Hero.module.css";

export function Hero() {
  const prefersReduced = useReducedMotion();
  const marqueeLoop = [...heroMarqueeItems, ...heroMarqueeItems];

  return (
    <>
      <section className={styles.heroSection} aria-label="Hero">
        {/* Seamless CSS right-to-left loop using all 6 hero images */}
        <div className={styles.slidesViewport} aria-hidden="true">
          <div className={styles.autoTrack}>
            {[0, 1].map((dupIndex) => (
              <div key={dupIndex} className={styles.slideGroup}>
                {heroSlides.map((slide, idx) => (
                  <div key={`${dupIndex}-${slide.id}`} className={styles.slideItem}>
                    <Image
                      src={slide.src}
                      alt={dupIndex === 0 ? slide.alt : ""}
                      fill
                      priority={dupIndex === 0 && idx === 0}
                      fetchPriority={dupIndex === 0 && idx === 0 ? "high" : undefined}
                      loading={dupIndex === 0 && idx < 2 ? "eager" : "lazy"}
                      sizes="(max-width: 480px) 92vw, (max-width: 767px) 84vw, (max-width: 1023px) 72vw, (max-width: 1440px) 90vw, 1520px"
                      quality={78}
                      className={styles.slideImage}
                      style={{
                        objectPosition: slide.objectPosition ?? "62% 30%",
                      }}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.overlayGradient} aria-hidden="true" />

        <div className={`container ${styles.contentWrap}`}>
          <div className={styles.inner}>
            <motion.div
              className={styles.kicker}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className={styles.kickerLine} aria-hidden="true" />
              <span>{siteConfig.tagline}</span>
            </motion.div>

            <motion.h1
              className={styles.headline}
              initial={prefersReduced ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.72,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              TRAIN HARDER.
              <br />
              <span className={styles.accentWord}>LIVE STRONGER.</span>
            </motion.h1>

            <motion.p
              className={styles.subtext}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.18,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              Build strength, improve movement and create a healthier lifestyle
              with fitness guidance designed around your goals.
            </motion.p>

            <motion.div
              className={styles.ctaGroup}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.62,
                delay: 0.28,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Button href="/training" variant="light" showArrow>
                Explore Training
              </Button>
              <Button
                href={buildWhatsAppUrl()}
                external
                variant="primary"
                showArrow
              >
                Start Your Journey
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      <div className={styles.marqueeBand} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {[0, 1].map((dup) => (
            <div key={dup} className={styles.marqueeGroup}>
              {marqueeLoop.map((word, idx) => (
                <span
                  key={`${dup}-${word}-${idx}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "2.25rem",
                  }}
                >
                  <span>{word}</span>
                  <span className={styles.dot} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
