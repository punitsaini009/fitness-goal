"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { mainNavigation } from "@/data/navigation";
import { buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";
import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";
import styles from "./Navbar.module.css";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`${styles.header} ${scrolled || pathname !== "/" ? styles.scrolled : ""}`}
      >
        <div className={`container ${styles.inner}`}>
          <Link href="/" aria-label="GOAL FITNESS — Home">
            <BrandMark />
          </Link>

          <nav aria-label="Primary navigation" className={styles.nav}>
            {mainNavigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.link} ${active ? styles.linkActive : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className={styles.activeBar}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className={styles.actions}>
            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.instagramBtn}
              aria-label={`Follow GOAL FITNESS on Instagram (${siteConfig.contact.instagramHandle})`}
              title={siteConfig.contact.instagramHandle}
            >
              <InstagramIcon size={20} variant="gradient" />
            </a>
            <div className={styles.desktopCta}>
              <Button
                href={buildWhatsAppUrl()}
                external
                compact
                showArrow
              >
                Start Your Journey
              </Button>
            </div>
            <button
              type="button"
              className={styles.menuBtn}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        pathname={pathname}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}
