import { siteConfig } from "@/data/siteConfig";
import { strings } from "@/data/strings";
import { VestmentMark } from "./VestmentMark";
import styles from "./VestmentLogo.module.css";

interface VestmentLogoProps {
  variant?: "horizontal" | "detailed";
  size?: "md" | "sm" | "inline";
  tone?: "light" | "dark";
}

function IntegratedWordmark({
  className,
  tone,
}: {
  className: string;
  tone: "light" | "dark";
}) {
  const brandInitial = siteConfig.brandPrefix.slice(0, 1);
  const brandRest = siteConfig.brandPrefix.slice(1);
  const wordmarkClass =
    tone === "dark" ? `${className} ${styles.toneDark}` : className;

  return (
    <span className={wordmarkClass}>
      <VestmentMark variant="inline" tone={tone} className={styles.inlineMark} />
      <span className={styles.srOnly}>{brandInitial}</span>
      {brandRest}
      <span className={styles.suffix}>{siteConfig.brandSuffix}</span>
    </span>
  );
}

export function VestmentLogo({
  variant = "horizontal",
  size = "md",
  tone = "light",
}: VestmentLogoProps) {
  if (variant === "detailed") {
    return (
      <div className={styles.detailed}>
        <IntegratedWordmark className={styles.detailedWordmark} tone={tone} />
        <span className={styles.divider} aria-hidden="true" />
        <p
          className={
            tone === "dark"
              ? `${styles.tagline} ${styles.taglineDark}`
              : styles.tagline
          }
        >
          {strings.site.tagline}
        </p>
      </div>
    );
  }

  const sizeClass =
    size === "sm"
      ? styles.wordmarkSm
      : size === "inline"
        ? styles.wordmarkInline
        : styles.wordmark;

  return <IntegratedWordmark className={sizeClass} tone={tone} />;
}
