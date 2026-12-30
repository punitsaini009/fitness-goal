import { useId } from "react";

interface InstagramIconProps {
  size?: number;
  variant?: "gradient" | "white" | "currentColor";
  className?: string;
}

/**
 * Recognisable official Instagram camera glyph (rounded square, inner lens ring,
 * and upper-right flash dot) with optional official Instagram gradient treatment.
 */
export function InstagramIcon({
  size = 20,
  variant = "gradient",
  className,
}: InstagramIconProps) {
  const gradId = useId();

  if (variant === "gradient") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <radialGradient
            id={gradId}
            cx="30%"
            cy="107%"
            r="150%"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#fdf497" />
            <stop offset="5%" stopColor="#fdf497" />
            <stop offset="45%" stopColor="#fd5949" />
            <stop offset="60%" stopColor="#d6249f" />
            <stop offset="90%" stopColor="#285AEB" />
          </radialGradient>
        </defs>
        <rect
          x="1.5"
          y="1.5"
          width="21"
          height="21"
          rx="6"
          fill={`url(#${gradId})`}
        />
        <rect
          x="5.2"
          y="5.2"
          width="13.6"
          height="13.6"
          rx="4"
          stroke="#FFFFFF"
          strokeWidth="1.8"
        />
        <circle
          cx="12"
          cy="12"
          r="3.2"
          stroke="#FFFFFF"
          strokeWidth="1.8"
        />
        <circle cx="16.1" cy="7.9" r="1" fill="#FFFFFF" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="5.2"
        stroke={variant === "white" ? "#FFFFFF" : "currentColor"}
        strokeWidth="2"
      />
      <circle
        cx="12"
        cy="12"
        r="4.2"
        stroke={variant === "white" ? "#FFFFFF" : "currentColor"}
        strokeWidth="2"
      />
      <circle
        cx="17.2"
        cy="6.8"
        r="1.25"
        fill={variant === "white" ? "#FFFFFF" : "currentColor"}
      />
    </svg>
  );
}
