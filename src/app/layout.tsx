import type { Metadata, Viewport } from "next";
import { Inter, Oswald } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import "@/styles/variables.css";
import "@/styles/globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#090909",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} | Home Training in Vaishali Nagar, Jaipur`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "GOAL FITNESS offers home training, personal fitness training, online coaching, and exercise programmes in Vaishali Nagar, Jaipur—serving Rangoli, Gandhi Path, and Chitrakoot.",
  keywords: [
    "GOAL FITNESS Vaishali Nagar Jaipur",
    "Fitness Training Vaishali Nagar",
    "Home Training Vaishali Nagar Jaipur",
    "Personal Fitness Training Jaipur",
    "Fitness Training Gandhi Path Jaipur",
    "Fitness Training Chitrakoot Jaipur",
    "Fitness Training Rangoli Jaipur",
    "Online Fitness Training",
    "Senior Citizen Fitness",
    "Beginner Fitness Training",
  ],
  openGraph: {
    type: "website",
    siteName: siteConfig.brandName,
    title: `${siteConfig.brandName} — ${siteConfig.tagline} | Vaishali Nagar, Jaipur`,
    description: siteConfig.shortDescription,
    images: [
      {
        url: "/images/hero/hero-01.jpg",
        width: 1344,
        height: 756,
        alt: "GOAL FITNESS athletic training hero in Vaishali Nagar, Jaipur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} — Vaishali Nagar, Jaipur`,
    description: siteConfig.shortDescription,
    images: ["/images/hero/hero-01.jpg"],
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: siteConfig.faviconPath, type: "image/png", sizes: "192x192" }],
    shortcut: siteConfig.faviconPath,
    apple: siteConfig.faviconPath,
  },
};

// Verified LocalBusiness structured data (no unverified street address or hours)
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: siteConfig.brandName,
  description: siteConfig.shortDescription,
  url: siteConfig.siteUrl,
  email: siteConfig.contact.email,
  telephone: siteConfig.contact.phoneNumber,
  sameAs: [siteConfig.contact.instagramUrl],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Vaishali Nagar, Jaipur",
    addressRegion: "Rajasthan",
    addressCountry: "IN",
  },
  areaServed: siteConfig.serviceAreas.map((area) => ({
    "@type": "Place",
    name: area.name,
  })),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <MotionConfig reducedMotion="user">
          <a href="#main-content" className="skipLink">
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <WhatsAppButton />
        </MotionConfig>
      </body>
    </html>
  );
}
