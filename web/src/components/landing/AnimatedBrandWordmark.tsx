import { VestmentMark } from "@/components/brand/VestmentMark";
import styles from "./AnimatedBrandWordmark.module.css";

export interface AnimatedBrandWordmarkProps {
  variant: "desktop" | "mobile";
  className?: string;
}

export function AnimatedBrandWordmark({
  variant,
  className,
}: AnimatedBrandWordmarkProps) {
  const rootClass = [
    styles.root,
    variant === "desktop" ? styles.desktop : styles.mobile,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rootClass} role="img" aria-label="vestment.in">
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.wordmarkRow}>
          <span className={styles.baseAnchor}>
            <span className={styles.markSlot}>
              <VestmentMark size={48} className={styles.markSvg} />
            </span>
            <span className={styles.prefixIn}>in</span>
            <span className={styles.baseWord}>vestment</span>
            <span className={styles.suffixGroup}>
              <span className={styles.suffixDot}>.</span>
              <span className={styles.suffixIn}>in</span>
            </span>
          </span>
        </div>

        <div className={styles.taglineStack}>
          <span className={`${styles.tagline} ${styles.tagline1}`}>
            Expertise needs Participation.
          </span>
          <span className={`${styles.tagline} ${styles.tagline2}`}>
            You bring the IN.
          </span>
          <span className={`${styles.tagline} ${styles.tagline3}`}>
            Together, we make it happen.
          </span>
        </div>
      </div>
    </div>
  );
}
