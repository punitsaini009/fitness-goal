import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import {
  buildMailtoUrl,
  buildPhoneUrl,
  buildWhatsAppUrl,
  siteConfig,
} from "@/data/siteConfig";
import styles from "./ContactLinks.module.css";

interface ContactLinksProps {
  tone?: "dark" | "light";
  whatsappMessage?: string;
}

export function ContactLinks({
  tone = "dark",
  whatsappMessage,
}: ContactLinksProps) {
  return (
    <div className={`${styles.grid} ${tone === "light" ? styles.light : ""}`}>
      <a
        href={buildWhatsAppUrl(whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.card}
        aria-label={`Message GOAL FITNESS on WhatsApp (${siteConfig.contact.whatsappDisplay})`}
      >
        <div>
          <div className={`${styles.iconWrap} ${styles.whatsappIcon}`}>
            <MessageCircle size={22} aria-hidden="true" />
          </div>
          <h3 className={styles.title}>WhatsApp</h3>
          <p className={styles.value}>{siteConfig.contact.whatsappDisplay}</p>
        </div>
        <span className={styles.action}>
          Message on WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </a>

      <a
        href={buildPhoneUrl()}
        className={styles.card}
        aria-label={`Call GOAL FITNESS (${siteConfig.contact.phoneDisplay})`}
      >
        <div>
          <div className={styles.iconWrap}>
            <Phone size={22} aria-hidden="true" />
          </div>
          <h3 className={styles.title}>Call Us</h3>
          <p className={styles.value}>{siteConfig.contact.phoneDisplay}</p>
        </div>
        <span className={styles.action}>
          Call Now <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </a>

      <a
        href={siteConfig.contact.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.card}
        aria-label={`Follow GOAL FITNESS on Instagram (${siteConfig.contact.instagramHandle})`}
      >
        <div>
          <div className={styles.iconWrap} style={{ background: "transparent" }}>
            <InstagramIcon size={34} variant="gradient" />
          </div>
          <h3 className={styles.title}>Instagram</h3>
          <p className={styles.value}>{siteConfig.contact.instagramHandle}</p>
        </div>
        <span className={styles.action}>
          Follow on Instagram <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </a>

      <a
        href={buildMailtoUrl("GOAL FITNESS Enquiry")}
        className={styles.card}
      >
        <div>
          <div className={styles.iconWrap}>
            <Mail size={22} aria-hidden="true" />
          </div>
          <h3 className={styles.title}>Email</h3>
          <p className={styles.value}>{siteConfig.contact.email}</p>
        </div>
        <span className={styles.action}>
          Send an Email <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </a>
    </div>
  );
}
