"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, X } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { mainNavigation } from "@/data/navigation";
import { buildMailtoUrl, buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";
import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import styles from "./MobileMenu.module.css";

interface MobileMenuProps {
  open: boolean;
  pathname: string;
  onClose: () => void;
}

export function MobileMenu({ open, pathname, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.aside
            className={styles.drawer}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
          >
            <div>
              <div className={styles.top}>
                <Link href="/" onClick={onClose} aria-label="GOAL FITNESS home">
                  <BrandMark compact />
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  className={styles.closeBtn}
                  aria-label="Close navigation menu"
                >
                  <X size={22} />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className={styles.links}>
                {mainNavigation.map((item, idx) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={`${styles.link} ${active ? styles.linkActive : ""}`}
                    >
                      <span>{item.label}</span>
                      <span className={styles.linkIndex}>
                        0{idx + 1}
                      </span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className={styles.bottom}>
              <Button
                href={buildWhatsAppUrl()}
                external
                fullWidth
                showArrow
              >
                Start Your Journey
              </Button>
              <div className={styles.channels}>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.channelLink}
                  aria-label={`Follow GOAL FITNESS on Instagram (${siteConfig.contact.instagramHandle})`}
                >
                  <InstagramIcon size={17} variant="gradient" /> {siteConfig.contact.instagramHandle}
                </a>
                <a
                  href={buildMailtoUrl("GOAL FITNESS Enquiry")}
                  className={styles.channelLink}
                >
                  <Mail size={16} aria-hidden="true" /> Email
                </a>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
