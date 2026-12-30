import styles from "./SectionHeading.module.css";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: "dark" | "light" | "red";
  align?: "left" | "center";
  size?: "default" | "large";
  as?: "h1" | "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
  align = "left",
  size = "default",
  as: Tag = "h2",
}: SectionHeadingProps) {
  const toneClass =
    tone === "light"
      ? styles.toneLight
      : tone === "red"
      ? styles.toneRed
      : styles.toneDark;

  return (
    <div
      className={[
        styles.wrapper,
        toneClass,
        align === "center" ? styles.centered : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {eyebrow && (
        <span className={`eyebrow ${tone === "red" ? "eyebrowLight" : ""}`}>
          {eyebrow}
        </span>
      )}
      <Tag
        className={[
          styles.heading,
          size === "large" ? styles.headingLarge : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {title}
      </Tag>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
