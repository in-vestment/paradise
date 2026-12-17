import Link from "next/link";
import { Fragment } from "react";
import { introSectionData } from "@/data/landing";
import styles from "./LandingSections.module.css";

export function IntroSection() {
  return (
    <section className={`${styles.section} ${styles.intro}`} id="start">
      <div>
        <p className="eyebrow">{introSectionData.eyebrow}</p>
        <h1>
          {introSectionData.headingLines.map((line, index) => (
            <Fragment key={line}>
              {index > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </h1>
      </div>

      <div>
        <p className={styles.introBody}>{introSectionData.body}</p>
        <Link className="text-link" href={introSectionData.ctaHref}>
          {introSectionData.ctaLabel} <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
