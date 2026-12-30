import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import {
  footerExerciseLinks,
  footerTrainingLinks,
  legalLinks,
  mainNavigation,
} from "@/data/navigation";
import {
  buildMailtoUrl,
  buildPhoneUrl,
  buildWhatsAppUrl,
  siteConfig,
} from "@/data/siteConfig";
import { BrandMark } from "@/components/ui/BrandMark";
import styles from "./Footer.module.css";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.topAccent} aria-hidden="true" />
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link href="/" aria-label="GOAL FITNESS Home">
              <BrandMark size="footer" />
            </Link>
            <p className={styles.intro}>{siteConfig.shortDescription}</p>
            <p
              className={styles.contactNote}
              style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", marginTop: 0 }}
            >
              <MapPin size={14} style={{ color: "var(--color-red)", flexShrink: 0 }} aria-hidden="true" />
              <span>{siteConfig.location.main}</span>
            </p>
          </div>

          <div>
            <h2 className={styles.colHeading}>Navigation</h2>
            <ul className={styles.linkList}>
              {mainNavigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.footerLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.colHeading}>Training</h2>
            <ul className={styles.linkList}>
              {footerTrainingLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.footerLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.colHeading}>Exercises</h2>
            <ul className={styles.linkList}>
              {footerExerciseLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.footerLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.colHeading}>Connect</h2>
            <ul className={styles.linkList}>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerLink}
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>WhatsApp: {siteConfig.contact.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a href={buildPhoneUrl()} className={styles.footerLink}>
                  <Phone size={16} aria-hidden="true" />
                  <span>Call: {siteConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerLink}
                  aria-label={`Follow GOAL FITNESS on Instagram (${siteConfig.contact.instagramHandle})`}
                >
                  <InstagramIcon size={17} variant="gradient" />
                  <span>{siteConfig.contact.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildMailtoUrl("GOAL FITNESS Enquiry")}
                  className={styles.footerLink}
                >
                  <Mail size={16} aria-hidden="true" />
                  Email Us
                </a>
              </li>
            </ul>
            <p className={styles.contactNote}>
              {siteConfig.contact.email}
            </p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {year} {siteConfig.brandName} — {siteConfig.tagline}. All rights
            reserved.
          </p>
          <div className={styles.legalRow}>
            {legalLinks.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
