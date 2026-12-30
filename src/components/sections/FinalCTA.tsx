import Image from "next/image";
import { buildWhatsAppUrl } from "@/data/siteConfig";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./FinalCTA.module.css";

export function FinalCTA() {
  return (
    <section className={styles.section} aria-label="Start your fitness journey">
      <div className={styles.mediaWrap} aria-hidden="true">
        <Image
          src="/images/hero/hero-06.jpg"
          alt="Calm confident athlete in a dark modern concrete fitness studio"
          fill
          sizes="100vw"
          className={styles.bgImage}
        />
      </div>
      <div className={styles.redAtmosphere} aria-hidden="true" />

      <div className="container">
        <Reveal className={styles.content}>
          <span className="eyebrow eyebrowLight">Take The First Step</span>
          <h2 className={styles.headline}>
            YOUR FITNESS JOURNEY
            <br />
            <span className={styles.highlight}>STARTS HERE.</span>
          </h2>
          <p className={styles.subtext}>
            Take the first step towards a more active lifestyle. Reach out
            directly on WhatsApp or explore our training options.
          </p>
          <div className={styles.actions}>
            <Button
              href={buildWhatsAppUrl()}
              external
              variant="primary"
              showArrow
            >
              Contact on WhatsApp
            </Button>
            <Button href="/training" variant="outlineLight" showArrow>
              Explore Training
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
