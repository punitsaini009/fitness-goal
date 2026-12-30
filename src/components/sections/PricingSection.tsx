import { Check } from "lucide-react";
import { pricingPackages } from "@/data/pricing";
import { buildWhatsAppUrl } from "@/data/siteConfig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./PricingSection.module.css";

interface PricingSectionProps {
  compactHeader?: boolean;
}

export function PricingSection({ compactHeader = false }: PricingSectionProps) {
  return (
    <section className="surfaceBlack sectionSpace" id="pricing">
      <div className="container">
        {!compactHeader && (
          <div className={styles.headerRow}>
            <SectionHeading
              eyebrow="Pricing & Packages"
              title="FLEXIBLE PACKAGES. TRANSPARENT ENQUIRY."
              description="Values below are editable placeholders—no unverified rates are published. Message on WhatsApp for exact current fees."
              tone="dark"
            />
            <Button href="/pricing" variant="outlineLight" showArrow>
              Compare All Packages
            </Button>
          </div>
        )}

        <div className={styles.grid}>
          {pricingPackages.map((pkg, idx) => (
            <Reveal
              key={pkg.id}
              delay={idx * 0.05}
              className={`${styles.card} ${pkg.featured ? styles.featured : ""}`}
            >
              <div className={styles.topRow}>
                <span className="placeholderNotice">Editable Placeholder</span>
                {pkg.badge && <span className={styles.badge}>{pkg.badge}</span>}
              </div>

              <div>
                <h3 className={styles.name}>{pkg.name}</h3>
                <p className={styles.desc}>{pkg.shortDescription}</p>
              </div>

              <div className={styles.priceWrap}>
                <div className={styles.price}>{pkg.pricePlaceholder}</div>
                <p className={styles.billingNote}>
                  {pkg.duration} · {pkg.billingNote}
                </p>
              </div>

              <ul className={styles.features}>
                {pkg.features.map((feat) => (
                  <li key={feat} className={styles.featureItem}>
                    <Check
                      size={16}
                      className={styles.checkIcon}
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <Button
                href={buildWhatsAppUrl(pkg.whatsappMessage)}
                external
                variant={pkg.featured ? "primary" : "outlineLight"}
                fullWidth
                showArrow
              >
                Enquire on WhatsApp
              </Button>
              <p className={styles.footerNote}>{pkg.channelNote}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
