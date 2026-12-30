import { faqs } from "@/data/faqs";
import { buildWhatsAppUrl } from "@/data/siteConfig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import styles from "./FAQSection.module.css";

export function FAQSection() {
  return (
    <section className="surfaceLight sectionSpace" id="faq">
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.introCol}>
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="CLEAR ANSWERS BEFORE YOU START."
              description="Everything you need to know about services, home training, the exercise library, and direct contact."
              tone="light"
            />
            <div className={styles.actions}>
              <Button href={buildWhatsAppUrl()} external variant="dark" showArrow>
                Ask on WhatsApp
              </Button>
            </div>
          </div>

          <Accordion items={faqs} tone="light" />
        </div>
      </div>
    </section>
  );
}
