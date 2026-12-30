import { howItWorksSteps } from "@/data/homepage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./HowItWorks.module.css";

export function HowItWorks() {
  return (
    <section className="surfaceRed sectionSpace" id="how-it-works">
      <div className="container">
        <SectionHeading
          eyebrow="How It Works"
          title="FOUR SIMPLE STEPS TO GET STARTED."
          description="No sign-up walls or complicated booking portals. Start with a direct conversation around what works for you."
          tone="red"
        />

        <div className={styles.grid}>
          <div className={styles.connector} aria-hidden="true" />
          {howItWorksSteps.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 0.08} className={styles.step}>
              <span className={styles.numBadge}>{step.number}</span>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.desc}>{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
