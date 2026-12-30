import { siteConfig } from "@/data/siteConfig";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./InstagramBanner.module.css";

export function InstagramBanner() {
  return (
    <section
      className={styles.section}
      aria-label="Follow GOAL FITNESS on Instagram"
    >
      <div className="container">
        <Reveal className={styles.banner}>
          <div className={styles.left}>
            <div className={styles.iconBox} aria-hidden="true">
              <InstagramIcon size={34} variant="gradient" />
            </div>
            <div className={styles.copy}>
              <span className={styles.handle}>
                {siteConfig.contact.instagramHandle}
              </span>
              <h2 className={styles.title}>Follow Our Journey on Instagram</h2>
              <p className={styles.desc}>
                Stay updated with training highlights, movement ideas, and
                updates from GOAL FITNESS.
              </p>
            </div>
          </div>

          <div className={styles.actionWrap}>
            <Button
              href={siteConfig.contact.instagramUrl}
              external
              variant="outlineLight"
              showArrow
              leadingIcon={<InstagramIcon size={18} variant="gradient" />}
            >
              Follow on Instagram
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
