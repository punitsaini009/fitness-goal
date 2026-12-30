import {
  CalendarClock,
  Home,
  Layers,
  MessageCircle,
  Target,
  TrendingUp,
} from "lucide-react";
import { whyChooseBenefits } from "@/data/homepage";
import type { BenefitItem } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./WhyChooseUs.module.css";

const iconMap: Record<BenefitItem["icon"], React.ComponentType<{ size?: number }>> = {
  calendar: CalendarClock,
  home: Home,
  target: Target,
  layers: Layers,
  message: MessageCircle,
  trending: TrendingUp,
};

export function WhyChooseUs() {
  return (
    <section className="surfaceLight sectionSpace" id="why-choose-us">
      <div className="container">
        <SectionHeading
          eyebrow="Why Choose GOAL FITNESS"
          title="PRACTICAL. APPROACHABLE. BUILT TO LAST."
          description="Honest service strengths focused on making consistent movement simpler to start and easier to keep up."
          tone="light"
        />

        <div className={styles.grid}>
          {whyChooseBenefits.map((benefit, idx) => {
            const Icon = iconMap[benefit.icon];
            return (
              <Reveal key={benefit.id} delay={idx * 0.05} className={styles.card}>
                <div className={styles.iconBox} aria-hidden="true">
                  <Icon size={24} />
                </div>
                <h3 className={styles.title}>{benefit.title}</h3>
                <p className={styles.desc}>{benefit.description}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
