import Link from "next/link";
import { exploreTopics } from "@/data/landing";
import styles from "./LandingSections.module.css";

export function ExploreTopics() {
  return (
    <section className={styles.exploreSection} id="explore">
      <div className={styles.section}>
        <h2>
          A little clarity.
          <br />A better place to begin.
        </h2>

        <div className={styles.topicGrid}>
          {exploreTopics.map((topic) => (
            <details key={topic.id} className={styles.topic}>
              <summary>
                <span className={styles.topicSymbol} aria-hidden="true">
                  {topic.symbol}
                </span>
                <h3>{topic.title}</h3>
                <p>{topic.summary}</p>
                <span className={styles.topicOpen} aria-hidden="true">
                  +
                </span>
              </summary>

              <div className={styles.topicDetail}>
                <p>{topic.detail}</p>
                <Link
                  className={`text-link ${styles.topicDetailLink}`}
                  href={topic.linkHref}
                >
                  {topic.linkLabel}
                </Link>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
