import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./AboutSection.module.css";

const pillars = [
  {
    title: "Home & Online Options",
    desc: "Practical movement guidance shaped around your space and schedule.",
  },
  {
    title: "Personal Attention",
    desc: "Clear technique cues and adaptable pacing for your starting level.",
  },
  {
    title: "Age-Wise Resources",
    desc: "Organised exercise ideas spanning kids, teens, adults, and seniors.",
  },
  {
    title: "Direct Communication",
    desc: "Connect easily through WhatsApp, Instagram, or Email.",
  },
];

export function AboutSection() {
  return (
    <section className="surfaceLight sectionSpace" id="about">
      <div className="container">
        <div className={styles.grid}>
          <Reveal className={styles.mediaCol}>
            <div className={styles.accentCorner} aria-hidden="true" />
            <div className={styles.imageFrame}>
              <Image
                src="/images/hero/hero-02.jpg"
                alt="Athlete performing a focused dumbbell shoulder press inside a modern home studio"
                fill
                sizes="(max-width: 960px) 100vw, 50vw"
                className={styles.image}
              />
              <span className={styles.captionTag}>
                Home Training &amp; Freelancing
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.12} className={styles.textCol}>
            <SectionHeading
              eyebrow="About GOAL FITNESS"
              title="MORE THAN FITNESS. A BETTER WAY OF LIVING."
              tone="light"
            />
            <p className={styles.bodyCopy}>
              GOAL FITNESS brings together home training, freelance personal
              guidance, online sessions, and structured exercise programmes built
              for real schedules. Rather than overwhelming routines or generic
              templates, the focus is on clear instruction, consistent movement,
              and respectful pacing tailored around how you live.
            </p>
            <p className={styles.bodyCopy}>
              Whether you are picking up fitness for the first time, staying
              active from home, or exploring gentle mobility routines across
              different age groups, every conversation starts simply—with your
              goals and comfort level.
            </p>

            <div className={styles.pillars}>
              {pillars.map((pillar) => (
                <div key={pillar.title} className={styles.pillar}>
                  <span className={styles.pillarTitle}>{pillar.title}</span>
                  <span className={styles.pillarDesc}>{pillar.desc}</span>
                </div>
              ))}
            </div>

            <div className={styles.actions}>
              <Button href="/about" variant="dark" showArrow>
                Discover Our Approach
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
