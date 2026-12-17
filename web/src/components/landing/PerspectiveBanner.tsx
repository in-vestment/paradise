import { Fragment } from "react";
import { perspectiveSectionData } from "@/data/landing";
import styles from "./LandingSections.module.css";

export function PerspectiveBanner() {
  return (
    <section className={styles.perspective}>
      <p className="eyebrow">{perspectiveSectionData.eyebrow}</p>
      <h2>
        {perspectiveSectionData.headingLines.map((line, index) => (
          <Fragment key={line}>
            {index > 0 && <br />}
            {line}
          </Fragment>
        ))}
      </h2>
      <p className={styles.perspectiveBody}>{perspectiveSectionData.body}</p>
    </section>
  );
}
