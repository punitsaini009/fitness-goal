import type { Metadata } from "next";
import { Clock, MapPin } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { ServiceAreasSection } from "@/components/sections/ServiceAreasSection";
import { FAQSection } from "@/components/sections/FAQSection";
import styles from "@/styles/subpages.module.css";

export const metadata: Metadata = {
  title: "Contact — Vaishali Nagar, Jaipur",
  description:
    "Contact GOAL FITNESS in Vaishali Nagar, Jaipur via WhatsApp (+91 63762 03794), phone (+91 80056 28805), Instagram, or Email. Serving Rangoli, Gandhi Path, and Chitrakoot.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="START THE CONVERSATION."
        description={`Reach GOAL FITNESS in ${siteConfig.location.main} directly via WhatsApp, phone call, Instagram, or Email.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        image="/images/exercises/senior-fitness.jpg"
        imageAlt="Warm sunlit home training space in Jaipur"
      />

      <section className="surfaceBlack sectionSpace">
        <div className="container">
          <SectionHeading
            eyebrow="Direct Channels"
            title="FOUR SIMPLE WAYS TO REACH US."
            description="Message us on WhatsApp for enquiries, call our additional contact number directly, follow our official Instagram page, or send us an email."
            tone="dark"
          />
          <div style={{ marginTop: "2.25rem" }}>
            <ContactLinks tone="dark" />
          </div>

          <div className={styles.cardGrid2}>
            <div className={styles.infoCardDark}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", color: "var(--color-red)" }}>
                <MapPin size={20} aria-hidden="true" />
                <span className={styles.cardIndex}>Main Location</span>
              </div>
              <h3 className={styles.cardTitle}>{siteConfig.location.short}</h3>
              <p className={styles.bodyDark}>{siteConfig.location.main}</p>
            </div>

            <div className={styles.infoCardDark}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", color: "var(--color-red)" }}>
                <Clock size={20} aria-hidden="true" />
                <span className={styles.cardIndex}>Availability</span>
              </div>
              <h3 className={styles.cardTitle}>Training Hours</h3>
              <p className={styles.bodyDark}>
                {siteConfig.contact.availabilityPlaceholder}
              </p>
            </div>
          </div>
        </div>
      </section>

      <ServiceAreasSection tone="dark" />

      <FAQSection />
    </>
  );
}
