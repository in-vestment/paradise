import Link from "next/link";
import { footerNavItems } from "@/data/navigation";
import { siteConfig } from "@/data/siteConfig";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.siteFooter}>
      <div className={styles.footerTop}>
        <Link className={styles.wordmark} href="/">
          {siteConfig.brandPrefix}
          <span>{siteConfig.brandSuffix}</span>
        </Link>

        <nav aria-label="Footer navigation">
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
