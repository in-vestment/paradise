import { siteConfig } from "@/data/siteConfig";
import { strings } from "@/data/strings";
import { VestmentMark } from "./VestmentMark";
import styles from "./VestmentLogo.module.css";

interface VestmentLogoProps {
  variant?: "horizontal" | "detailed";
  size?: "md" | "sm" | "inline";
}

function IntegratedWordmark({ className }: { className: string }) {
  const brandInitial = siteConfig.brandPrefix.slice(0, 1);
  const brandRest = siteConfig.brandPrefix.slice(1);

  return (
    <span className={className}>
      <VestmentMark variant="inline" className={styles.inlineMark} />
      <span className={styles.srOnly}>{brandInitial}</span>
      {brandRest}
      <span className={styles.suffix}>{siteConfig.brandSuffix}</span>
    </span>
  );
}

export function VestmentLogo({
  variant = "horizontal",
  size = "md",
}: VestmentLogoProps) {
  if (variant === "detailed") {
    return (
      <div className={styles.detailed}>
        <IntegratedWordmark className={styles.detailedWordmark} />
        <span className={styles.divider} aria-hidden="true" />
        <p className={styles.tagline}>{strings.site.tagline}</p>
      </div>
    );
  }

  const sizeClass =
    size === "sm"
      ? styles.wordmarkSm
      : size === "inline"
        ? styles.wordmarkInline
        : styles.wordmark;

  return <IntegratedWordmark className={sizeClass} />;
}
