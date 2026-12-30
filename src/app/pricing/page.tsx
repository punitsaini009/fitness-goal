import type { Metadata } from "next";
import { buildWhatsAppUrl } from "@/data/siteConfig";
import { PageHero } from "@/components/layout/PageHero";
import { PricingSection } from "@/components/sections/PricingSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { Button } from "@/components/ui/Button";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Pricing & Packages",
  description:
    "Flexible training package options for Home Training, Personal Training, Online Training, Monthly Programmes, and Custom Training.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing & Packages"
        title="SIMPLE PACKAGE OPTIONS."
        description="All prices below are editable placeholders until confirmed by GOAL FITNESS. Message directly on WhatsApp to confirm exact current rates for your schedule and location."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
        image="/images/hero/hero-athlete.jpg"
        imageAlt="GOAL FITNESS training environment"
        actions={
          <Button href={buildWhatsAppUrl()} external variant="primary" showArrow>
            Request Current Pricing
          </Button>
        }
      />

      <PricingSection compactHeader />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
