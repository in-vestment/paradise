import Link from "next/link";
import { VestmentLogo } from "@/components/brand/VestmentLogo";
import { footerNavItems } from "@/data/navigation";
import { siteConfig } from "@/data/siteConfig";
import { strings } from "@/data/strings";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.siteFooter}>
      <div className={styles.footerTop}>
        <Link
          className={styles.brandLink}
          href="/"
          aria-label={strings.a11y.homeLink}
        >
          <VestmentLogo markSize={26} />
        </Link>

        <nav aria-label={strings.a11y.footerNavigation}>
          {footerNavItems.map((item) =>
            item.external ? (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ) : (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ),
          )}
        </nav>
      </div>

      <p className={styles.disclaimer}>{siteConfig.disclaimer}</p>
      <small className={styles.copyright}>
        © {year} {siteConfig.copyrightOwner}
      </small>
    </footer>
  );
}
