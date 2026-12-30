import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section
      className="surfaceBlack"
      style={{
        minHeight: "76vh",
        display: "flex",
        alignItems: "center",
        paddingTop: "var(--nav-height)",
      }}
    >
      <div className="container" style={{ textAlign: "center", maxWidth: "640px" }}>
        <span
          className="displayFont"
          style={{
            display: "block",
            fontSize: "clamp(5rem, 14vw, 9rem)",
            fontWeight: 700,
            color: "var(--color-red)",
          }}
        >
          404
        </span>
        <h1
          className="displayFont"
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            marginBottom: "1rem",
          }}
        >
          PAGE NOT FOUND
        </h1>
        <p style={{ color: "var(--text-muted-light)", marginBottom: "2rem" }}>
          The page you are looking for has moved or does not exist. Head back to
          the homepage or explore our training options.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
          <Button href="/" variant="primary" showArrow>
            Back to Home
          </Button>
          <Link
            href="/training"
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "0.85rem 1.5rem",
              border: "1px solid rgba(255,255,255,0.28)",
              fontFamily: "var(--font-display)",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            Explore Training
          </Link>
        </div>
      </div>
    </section>
  );
}
