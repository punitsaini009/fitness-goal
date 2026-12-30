import { siteConfig } from "@/data/siteConfig";
import styles from "./BrandMark.module.css";

interface BrandMarkProps {
  compact?: boolean;
  size?: "navbar" | "footer";
}

/**
 * Renders the original white GOAL FITNESS logo (transparent PNG
 * converted directly from the supplied artwork) preserving its exact
 * original proportions via `object-fit: contain`.
 */
export function BrandMark({
  compact = false,
  size = "navbar",
}: BrandMarkProps) {
  return (
    <span
      className={[
        styles.brand,
        compact ? styles.compact : "",
        size === "footer" ? styles.footerLogo : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={siteConfig.logoPath}
        alt={`${siteConfig.brandName} — ${siteConfig.tagline}`}
        width={1228}
        height={781}
        decoding="async"
        className={styles.logoImg}
      />
    </span>
  );
}
