import { VestmentMark } from "@/components/brand/VestmentMark";
import { siteConfig } from "@/data/siteConfig";
import { strings } from "@/data/strings";
import styles from "./AnimatedBrandWordmark.module.css";

export interface AnimatedBrandWordmarkProps {
  variant: "desktop" | "mobile";
  className?: string;
}

export function AnimatedBrandWordmark({
  variant,
  className,
}: AnimatedBrandWordmarkProps) {
  const brandRest = siteConfig.brandPrefix.slice(1);
  const rootClass = [
    styles.root,
    variant === "desktop" ? styles.desktop : styles.mobile,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rootClass} role="img" aria-label={siteConfig.brandDisplay}>
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.wordmarkRow}>
          <span className={styles.baseAnchor}>
            <span className={styles.prefixIn}>in</span>
            <span className={styles.baseWord}>
              <VestmentMark variant="inline" className={styles.inlineMark} />
              {brandRest}
            </span>
            <span className={styles.suffixGroup}>
              <span className={styles.suffixDot}>.</span>
              <span className={styles.suffixIn}>in</span>
            </span>
          </span>
        </div>

        <div className={styles.taglineStack}>
          <span className={`${styles.tagline} ${styles.tagline1}`}>
            {strings.landing.hero.taglines[0]}
          </span>
          <span className={`${styles.tagline} ${styles.tagline2}`}>
            {strings.landing.hero.taglines[1]}
          </span>
          <span className={`${styles.tagline} ${styles.tagline3}`}>
            {strings.landing.hero.taglines[2]}
          </span>
        </div>
      </div>
    </div>
  );
}
