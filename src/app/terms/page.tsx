import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";
import { PageHero } from "@/components/layout/PageHero";
import styles from "@/styles/subpages.module.css";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms & Conditions outline for ${siteConfig.brandName}. Review and confirm business-specific terms prior to launch.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal Information"
        title="TERMS & CONDITIONS."
        description="Initial draft terms governing general informational use of the GOAL FITNESS website and exercise library."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />

      <section className="surfaceLight sectionSpace">
        <div className="containerNarrow">
          <div className={styles.legalBody}>
            <div>
              <span className="placeholderNotice">
                Draft — Owner Review Required Before Launch
              </span>
            </div>

            <div className={styles.legalBlock}>
              <h2 className={styles.legalHeading}>
                1. Informational Content Only
              </h2>
              <p className={styles.bodyLight}>
                Content on {siteConfig.brandName}, including training
                descriptions and the age-wise exercise library, is provided for
                general fitness information only. It is not medical advice,
                diagnosis, or treatment, and does not guarantee specific
                outcomes.
              </p>
            </div>

            <div className={styles.legalBlock}>
              <h2 className={styles.legalHeading}>2. Health &amp; Safety</h2>
              <p className={styles.bodyLight}>
                Physical activity carries inherent risk. Please consult a
                qualified healthcare professional before starting unfamiliar
                exercise routines—especially for senior citizens, children,
                teenagers, or individuals with medical conditions or movement
                limitations.
              </p>
            </div>

            <div className={styles.legalBlock}>
              <h2 className={styles.legalHeading}>
                3. Pricing &amp; Availability
              </h2>
              <p className={styles.bodyLight}>
                Any placeholder figures displayed prior to owner confirmation
                are illustrative only. Actual package rates, schedules, and
                service availability are confirmed directly via WhatsApp or
                Email.
              </p>
            </div>

            <div className={styles.legalBlock}>
              <h2 className={styles.legalHeading}>4. Business Details</h2>
              <p className={styles.bodyLight}>
                [CONFIRM BEFORE LAUNCH] Insert verified business legal name,
                governing jurisdiction, and cancellation terms here.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
