import { siteConfig } from "@/data/siteConfig";
import { VestmentMark } from "./VestmentMark";
import styles from "./VestmentLogo.module.css";

interface VestmentLogoProps {
  variant?: "horizontal" | "detailed";
  markSize?: number;
}

export function VestmentLogo({
  variant = "horizontal",
  markSize = 28,
}: VestmentLogoProps) {
  if (variant === "detailed") {
    return (
      <div className={styles.detailed}>
        <div className={styles.detailedBadge}>
          <VestmentMark size={40} className={styles.mark} />
        </div>
        <span className={styles.detailedWordmark}>
          {siteConfig.brandPrefix}
          <span>{siteConfig.brandSuffix}</span>
        </span>
        <span className={styles.divider} aria-hidden="true" />
        <p className={styles.tagline}>
          Clear ideas. Thoughtful decisions. A lifetime in view.
        </p>
      </div>
    );
  }

  return (
    <span className={styles.horizontal}>
      <VestmentMark size={markSize} className={styles.mark} />
      <span className={styles.wordmark}>
        {siteConfig.brandPrefix}
        <span>{siteConfig.brandSuffix}</span>
      </span>
    </span>
  );
}
