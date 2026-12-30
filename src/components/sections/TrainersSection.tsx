import Image from "next/image";
import { UserRound } from "lucide-react";
import { trainers } from "@/data/trainers";
import { buildWhatsAppUrl } from "@/data/siteConfig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./TrainersSection.module.css";

export function TrainersSection() {
  return (
    <section className="surfaceCharcoal sectionSpace" id="trainers">
      <div className="container">
        <div className={styles.headerRow}>
          <SectionHeading
            eyebrow="Meet Our Trainers"
            title="DEDICATED COACHING PROFILES."
            description="Trainer profiles below use clearly marked placeholders until verified names, photographs, and qualifications are supplied."
            tone="dark"
          />
          <Button href="/trainers" variant="outlineLight" showArrow>
            View Trainers Page
          </Button>
        </div>

        <div className={styles.grid}>
          {trainers.map((trainer, idx) => (
            <Reveal key={trainer.id} delay={idx * 0.07} className={styles.card}>
              <div className={styles.portraitSlot}>
                {trainer.image ? (
                  <Image
                    src={trainer.image}
                    alt={trainer.imageAlt}
                    fill
                    sizes="(max-width: 620px) 100vw, (max-width: 960px) 50vw, 33vw"
                    className={styles.portraitImage}
                  />
                ) : (
                  <>
                    <div className={styles.placeholderIcon} aria-hidden="true">
                      <UserRound size={28} />
                    </div>
                    <span className={styles.slotLabel}>
                      Portrait Placeholder
                    </span>
                  </>
                )}
              </div>

              <div className={styles.body}>
                {trainer.isPlaceholder && (
                  <span className="placeholderNotice">Placeholder Profile</span>
                )}
                <div>
                  <h3 className={styles.name}>{trainer.name}</h3>
                  <p className={styles.role}>{trainer.role}</p>
                </div>
                <p className={styles.bio}>{trainer.bio}</p>
                <div className={styles.tags}>
                  {trainer.specialisation.map((spec) => (
                    <span key={spec} className={styles.tag}>
                      {spec}
                    </span>
                  ))}
                </div>
                <p className={styles.expNote}>{trainer.experience}</p>
                <Button
                  href={buildWhatsAppUrl(trainer.whatsappMessage)}
                  external
                  variant="outlineLight"
                  compact
                  fullWidth
                >
                  Enquire on WhatsApp
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
