import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./PageHero.module.css";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: Crumb[];
  image?: string;
  imageAlt?: string;
  actions?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  image,
  imageAlt = "",
  actions,
}: PageHeroProps) {
  return (
    <section className={styles.hero}>
      {image && (
        <div className={styles.bgMedia} aria-hidden="true">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className={styles.bgImage}
          />
        </div>
      )}
      <div className={styles.overlay} aria-hidden="true" />
      <div className={styles.redGlow} aria-hidden="true" />

      <div className="container">
        <div className={styles.content}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
            {breadcrumbs.map((crumb, idx) => (
              <span
                key={`${crumb.label}-${idx}`}
                style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
              >
                {crumb.href ? (
                  <Link href={crumb.href}>{crumb.label}</Link>
                ) : (
                  <span style={{ color: "var(--color-white)" }}>{crumb.label}</span>
                )}
                {idx < breadcrumbs.length - 1 && (
                  <ChevronRight size={14} aria-hidden="true" />
                )}
              </span>
            ))}
          </nav>

          <span className="eyebrow">{eyebrow}</span>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.description}>{description}</p>
          {actions && <div className={styles.actions}>{actions}</div>}
        </div>
      </div>
    </section>
  );
}
