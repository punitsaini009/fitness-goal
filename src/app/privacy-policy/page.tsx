import type { Metadata } from "next";
import { buildMailtoUrl, buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";
import { PageHero } from "@/components/layout/PageHero";
import styles from "@/styles/subpages.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy outline for ${siteConfig.brandName}. Review and confirm business-specific legal details prior to launch.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal Information"
        title="PRIVACY POLICY."
        description="Initial draft policy reflecting that this website has no login system, no database, and no online booking backend."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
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
              <h2 className={styles.legalHeading}>1. Information We Collect</h2>
              <p className={styles.bodyLight}>
                This website does not provide user accounts, login forms,
                payment checkouts, or databases. It does not directly store
                personal data entered on the site.
              </p>
            </div>

            <div className={styles.legalBlock}>
              <h2 className={styles.legalHeading}>
                2. External Communication Channels
              </h2>
              <p className={styles.bodyLight}>
                When you choose to tap WhatsApp, Instagram, or Email links on
                this site, you leave this website and interact through those
                third-party platforms, which operate under their own privacy
                policies.
              </p>
            </div>

            <div className={styles.legalBlock}>
              <h2 className={styles.legalHeading}>3. Analytics &amp; Cookies</h2>
              <p className={styles.bodyLight}>
                [CONFIRM BEFORE LAUNCH] Specify here whether hosting or
                analytics tools (such as Vercel Analytics) are enabled on the
                live deployment.
              </p>
            </div>

            <div className={styles.legalBlock}>
              <h2 className={styles.legalHeading}>4. Contact</h2>
              <p className={styles.bodyLight}>
                For questions regarding this policy, contact{" "}
                <strong>{siteConfig.brandName}</strong> at{" "}
                <a
                  href={buildMailtoUrl("GOAL FITNESS Privacy Enquiry")}
                  style={{ color: "var(--color-red)", fontWeight: 600 }}
                >
                  {siteConfig.contact.email}
                </a>{" "}
                or WhatsApp{" "}
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--color-red)", fontWeight: 600 }}
                >
                  {siteConfig.contact.whatsappDisplay}
                </a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
