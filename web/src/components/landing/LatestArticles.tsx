import Link from "next/link";
import {
  type ArticleSummary,
  introductionCardData,
  latestArticlesSectionData,
} from "@/data/landing";
import styles from "./LandingSections.module.css";

interface LatestArticlesProps {
  posts: readonly ArticleSummary[];
}

export function LatestArticles({ posts }: LatestArticlesProps) {
  return (
    <section className={styles.section} id="articles">
      <div className={styles.sectionHeading}>
        <h2>{latestArticlesSectionData.heading}</h2>
        <Link
          className={`text-link ${styles.sectionHeadingLink}`}
          href={latestArticlesSectionData.allBlogsHref}
        >
          {latestArticlesSectionData.allBlogsLabel}{" "}
          <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className={styles.articleGrid}>
        {posts.slice(0, 3).map((post) => (
          <article key={post.url} className={styles.articleCard}>
            <p className="eyebrow">{post.category}</p>
            <h3>
              <Link href={post.url}>{post.title}</Link>
            </h3>
            <div className={styles.articleExcerpt}>{post.excerpt}</div>
            <p className={styles.articleMeta}>
              <time dateTime={post.dateIso}>{post.dateFormatted}</time>
              <span aria-hidden="true">↗</span>
            </p>
          </article>
        ))}

        <article className={styles.articleCard}>
          <p className="eyebrow">{introductionCardData.eyebrow}</p>
          <h3>
            <Link href={introductionCardData.href}>
              {introductionCardData.title}
            </Link>
          </h3>
          <div className={styles.articleExcerpt}>{introductionCardData.excerpt}</div>
          <Link className="text-link" href={introductionCardData.href}>
            {introductionCardData.ctaLabel} <span aria-hidden="true">→</span>
          </Link>
        </article>
      </div>
    </section>
  );
}
