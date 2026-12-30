import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/siteConfig";
import styles from "./WhatsAppButton.module.css";

export function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with GOAL FITNESS on WhatsApp"
      className={styles.floating}
    >
      <MessageCircle size={22} strokeWidth={2.3} aria-hidden="true" />
      <span className={styles.label}>WhatsApp</span>
    </a>
  );
}
