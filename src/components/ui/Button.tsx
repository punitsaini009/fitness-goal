import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./Button.module.css";

type ButtonVariant =
  | "primary"
  | "light"
  | "dark"
  | "outlineLight"
  | "outlineDark"
  | "whatsapp";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  compact?: boolean;
  fullWidth?: boolean;
  showArrow?: boolean;
  leadingIcon?: ReactNode;
  className?: string;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  external?: boolean;
  ariaLabel?: string;
  onClick?: undefined;
  type?: undefined;
}

interface NativeButtonProps extends BaseProps {
  href?: undefined;
  external?: undefined;
  ariaLabel?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

type ButtonProps = LinkButtonProps | NativeButtonProps;

export function Button({
  children,
  variant = "primary",
  compact = false,
  fullWidth = false,
  showArrow = false,
  leadingIcon,
  className = "",
  ...rest
}: ButtonProps) {
  const classes = [
    styles.btn,
    styles[variant],
    compact ? styles.btnCompact : "",
    fullWidth ? styles.btnFull : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <>
      {leadingIcon && <span className={styles.icon}>{leadingIcon}</span>}
      <span>{children}</span>
      {showArrow && (
        <span className={`${styles.icon} ${styles.arrowIcon}`} aria-hidden="true">
          <ArrowRight size={17} strokeWidth={2.2} />
        </span>
      )}
    </>
  );

  if ("href" in rest && rest.href) {
    if (rest.external) {
      return (
        <a
          href={rest.href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          aria-label={rest.ariaLabel}
        >
          {inner}
        </a>
      );
    }

    return (
      <Link href={rest.href} className={classes} aria-label={rest.ariaLabel}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={rest.type ?? "button"}
      onClick={rest.onClick}
      className={classes}
      aria-label={rest.ariaLabel}
    >
      {inner}
    </button>
  );
}
