import { Quote } from "lucide-react";
import {
  showPublicTestimonials,
  testimonialPlaceholders,
} from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./TestimonialsSection.module.css";

export function TestimonialsSection() {
  return (
    <section className="surfaceBlack sectionSpace" id="testimonials">
      <div className="container">
        <SectionHeading
          eyebrow="Client Feedback"
          title="REAL VOICES ONLY."
          description={
            showPublicTestimonials
              ? "Verified feedback shared by GOAL FITNESS clients."
              : "No fabricated reviews or star ratings are displayed. These sample placeholder slots remain unpublished until replaced with genuine, verified client feedback."
          }
          tone="dark"
        />

        <div className={styles.grid}>
          {testimonialPlaceholders.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.06}
              className={`${styles.card} ${!item.isPlaceholder ? styles.solidCard : ""}`}
            >
              {item.isPlaceholder && (
                <span className="placeholderNotice">
                  Sample Slot — Unpublished
                </span>
              )}
              <Quote size={24} className={styles.quoteIcon} aria-hidden="true" />
              <p className={styles.feedback}>{item.feedback}</p>
              <div className={styles.meta}>
                <span className={styles.name}>{item.name}</span>
                <span className={styles.category}>{item.category}</span>
              </div>
            </Reveal>
          ))}
        </div>

        {!showPublicTestimonials && (
          <p className={styles.devBanner}>
            Developer Note: Update{" "}
            <code>src/data/testimonials.ts</code> with real verified reviews and
            flip <code>showPublicTestimonials</code> to <code>true</code> when
            ready.
          </p>
        )}
      </div>
    </section>
  );
}
