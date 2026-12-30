"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { galleryCategories, galleryItems } from "@/data/gallery";
import type { GalleryCategory } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import styles from "./GallerySection.module.css";

interface GallerySectionProps {
  compactHeader?: boolean;
  limit?: number;
}

export function GallerySection({
  compactHeader = false,
  limit,
}: GallerySectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = galleryItems.filter(
    (item) => selectedCategory === "All" || item.category === selectedCategory
  );
  const visibleItems = limit ? filtered.slice(0, limit) : filtered;
  const activeItem =
    activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, visibleItems.length]);

  return (
    <section className="surfaceCharcoal sectionSpace" id="gallery">
      <div className="container">
        {!compactHeader && (
          <div className={styles.headerRow}>
            <SectionHeading
              eyebrow="Fitness Gallery"
              title="INSIDE THE TRAINING EXPERIENCE."
              description="Filter by category and select any photograph to expand it in fullscreen view."
              tone="dark"
            />
            <Button href="/gallery" variant="outlineLight" showArrow>
              Open Full Gallery
            </Button>
          </div>
        )}

        <div
          className={styles.filterBar}
          role="group"
          aria-label="Gallery category filter"
        >
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`${styles.filterBtn} ${selectedCategory === cat ? styles.filterActive : ""}`}
              onClick={() => {
                setSelectedCategory(cat);
                setActiveIndex(null);
              }}
              aria-pressed={selectedCategory === cat}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.tile} ${selectedCategory === "All" && item.span === "wide" ? styles.wide : ""}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`View larger image: ${item.title}`}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes={
                  item.span === "wide"
                    ? "(max-width: 600px) 100vw, 66vw"
                    : "(max-width: 600px) 100vw, 33vw"
                }
                className={styles.image}
              />
              <span className={styles.expandIcon} aria-hidden="true">
                <Maximize2 size={16} />
              </span>
              <div className={styles.overlay}>
                <span className={styles.tileCat}>{item.category}</span>
                <span className={styles.tileTitle}>{item.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            className={styles.lightboxBackdrop}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              className={styles.lightboxContent}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
              >
                <X size={20} />
              </button>

              <div className={styles.lightboxMedia}>
                <Image
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  fill
                  sizes="90vw"
                  className={styles.lightboxImg}
                />
              </div>

              <div className={styles.lightboxFooter}>
                <div>
                  <span className={styles.tileCat}>{activeItem.category}</span>
                  <h3 className={styles.lightboxTitle}>{activeItem.title}</h3>
                  <p className={styles.lightboxDesc}>
                    {activeItem.description}
                  </p>
                </div>

                {visibleItems.length > 1 && (
                  <div className={styles.navBtns}>
                    <button
                      type="button"
                      className={styles.navBtn}
                      aria-label="Previous image"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex - 1 + visibleItems.length) %
                            visibleItems.length
                        )
                      }
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      className={styles.navBtn}
                      aria-label="Next image"
                      onClick={() =>
                        setActiveIndex((activeIndex + 1) % visibleItems.length)
                      }
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
