"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp, Clock, Search, ShieldAlert } from "lucide-react";
import { exerciseCategories } from "@/data/exercises";
import type { ExerciseAgeSlug, ExerciseItem } from "@/types";
import styles from "./ExerciseExplorer.module.css";

interface ExerciseExplorerProps {
  items: ExerciseItem[];
  showCategoryFilter?: boolean;
  initialCategory?: ExerciseAgeSlug | "all";
}

export function ExerciseExplorer({
  items,
  showCategoryFilter = true,
  initialCategory = "all",
}: ExerciseExplorerProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    ExerciseAgeSlug | "all"
  >(initialCategory);
  const [expandedId, setExpandedId] = useState<string | null>(
    items[0]?.id ?? null
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const catOk =
        selectedCategory === "all" || item.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.subCategory.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.difficulty.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [items, query, selectedCategory]);

  return (
    <div>
      <div className={styles.controls}>
        <div className={styles.searchWrap}>
          <Search size={18} className={styles.searchIcon} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search exercises, mobility, chair, squat..."
            aria-label="Search exercises"
            className={styles.searchInput}
          />
        </div>

        {showCategoryFilter && (
          <div className={styles.tabs} role="group" aria-label="Filter by age group">
            <button
              type="button"
              className={`${styles.tab} ${selectedCategory === "all" ? styles.tabActive : ""}`}
              onClick={() => setSelectedCategory("all")}
              aria-pressed={selectedCategory === "all"}
            >
              All Ages
            </button>
            {exerciseCategories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                className={`${styles.tab} ${selectedCategory === cat.slug ? styles.tabActive : ""}`}
                onClick={() => setSelectedCategory(cat.slug)}
                aria-pressed={selectedCategory === cat.slug}
              >
                {cat.title}
              </button>
            ))}
          </div>
        )}
      </div>

      <p className={styles.resultCount}>
        Showing <strong>{filtered.length}</strong>{" "}
        {filtered.length === 1 ? "exercise" : "exercises"}
      </p>

      {filtered.length === 0 ? (
        <div className={styles.emptyState}>
          No matching exercises found. Try clearing your search or selecting a
          different age category.
        </div>
      ) : (
        <div className={styles.grid}>
          {filtered.map((item) => {
            const isOpen = expandedId === item.id;
            return (
              <article key={item.id} className={styles.card}>
                <div className={styles.media}>
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw"
                    className={styles.image}
                  />
                  <div className={styles.badgeRow}>
                    <span className={`${styles.badge} ${styles.badgeRed}`}>
                      {item.difficulty}
                    </span>
                    <span className={styles.badge}>{item.categoryLabel}</span>
                  </div>
                </div>

                <div className={styles.body}>
                  <span className={styles.subCat}>{item.subCategory}</span>
                  <h3 className={styles.title}>{item.name}</h3>
                  <p className={styles.desc}>{item.description}</p>

                  {item.duration && (
                    <div className={styles.meta}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                        <Clock size={14} aria-hidden="true" />
                        {item.duration}
                      </span>
                    </div>
                  )}

                  <button
                    type="button"
                    className={styles.toggleBtn}
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? null : item.id)}
                  >
                    <span>
                      {isOpen ? "Hide Instructions" : "View Instructions & Safety"}
                    </span>
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className={styles.detailsPanel}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className={styles.detailsInner}>
                          {item.equipment && (
                            <p style={{ fontSize: "0.84rem", color: "var(--color-black)" }}>
                              <strong>Equipment:</strong> {item.equipment}
                            </p>
                          )}
                          <ol className={styles.stepList}>
                            {item.instructions.map((step) => (
                              <li key={step}>{step}</li>
                            ))}
                          </ol>
                          <div className={styles.safetyNote} role="note">
                            <ShieldAlert
                              size={16}
                              style={{ color: "var(--color-red)", flexShrink: 0, marginTop: "0.15rem" }}
                              aria-hidden="true"
                            />
                            <span>
                              <strong>Safety:</strong> {item.safetyInfo}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
