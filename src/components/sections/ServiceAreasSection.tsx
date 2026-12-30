import { ExternalLink, MapPin, Phone } from "lucide-react";
import { buildPhoneUrl, siteConfig } from "@/data/siteConfig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./ServiceAreasSection.module.css";

interface ServiceAreasSectionProps {
  tone?: "dark" | "light";
  compact?: boolean;
}

export function ServiceAreasSection({
  tone = "dark",
  compact = false,
}: ServiceAreasSectionProps) {
  const isLight = tone === "light";

  return (
    <section
      className={`${isLight ? "surfaceLight" : "surfaceBlack"} sectionSpace ${isLight ? styles.light : ""}`}
      id="service-areas"
      aria-label="GOAL FITNESS Service Areas in Jaipur"
    >
      <div className="container">
        <div className={styles.headerRow}>
          <SectionHeading
            eyebrow="Our Service Areas"
            title="BRINGING FITNESS TRAINING CLOSER TO YOUR NEIGHBOURHOOD."
            description={`Serving ${siteConfig.location.main} and nearby localities with convenient home training and personal fitness guidance.`}
            tone={tone}
          />
          <div
            className={`${styles.mainLocationBadge} ${isLight ? styles.lightBadge : ""}`}
          >
            <MapPin size={16} color="var(--color-red)" aria-hidden="true" />
            <span>{siteConfig.location.short}</span>
          </div>
        </div>

        <div className={styles.areaGrid}>
          {siteConfig.serviceAreas.map((area, idx) => (
            <Reveal
              key={area.id}
              delay={idx * 0.06}
              className={styles.areaCard}
            >
              <div className={styles.pinBox} aria-hidden="true">
                <MapPin size={22} />
              </div>
              <span className={styles.areaLabel}>{area.areaLabel}</span>
              <h3 className={styles.areaName}>{area.name}</h3>
              <p className={styles.areaDesc}>{area.description}</p>
            </Reveal>
          ))}
        </div>

        <div className={styles.mapLayout}>
          <div className={styles.mapInfo}>
            <span className="eyebrow">Location &amp; Map</span>
            <h3 className={styles.mapHeading}>FIND GOAL FITNESS NEAR YOU</h3>
            <p className={styles.mapCopy}>
              Main location: <strong>{siteConfig.location.main}</strong>.
              Explore the area on Google Maps or reach out directly by phone or
              WhatsApp to confirm home training availability in your locality.
            </p>

            <ul className={styles.areaMiniList}>
              {siteConfig.serviceAreas.map((area) => (
                <li key={area.id} className={styles.areaMiniItem}>
                  <MapPin
                    size={15}
                    style={{ color: "var(--color-red)", flexShrink: 0 }}
                    aria-hidden="true"
                  />
                  <span>{area.name}</span>
                </li>
              ))}
            </ul>

            <div className={styles.quickContacts}>
              <Button
                href={siteConfig.location.mapsSearchUrl}
                external
                variant="primary"
                compact
                leadingIcon={<ExternalLink size={16} aria-hidden="true" />}
              >
                Open in Google Maps
              </Button>
              <Button
                href={buildPhoneUrl()}
                variant={isLight ? "outlineDark" : "outlineLight"}
                compact
                leadingIcon={<Phone size={15} aria-hidden="true" />}
              >
                {siteConfig.contact.phoneDisplay}
              </Button>
            </div>
          </div>

          <div
            className={`${styles.mapFrameWrap} ${compact ? styles.mapFrameWrapCompact : ""}`}
          >
            <iframe
              title="GOAL FITNESS — Vaishali Nagar, Jaipur Location Map"
              src={siteConfig.location.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className={styles.mapIframe}
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
