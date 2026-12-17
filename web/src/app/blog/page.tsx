import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { ProseArticle } from "@/components/layout/ProseArticle";
import { strings } from "@/data/strings";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: strings.pages.blog.title,
  description: strings.pages.blog.description,
  alternates: {
    canonical: "/blog/",
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <PageShell>
      <ProseArticle title={strings.pages.blog.title}>
        <h2 id="blog-posts">{strings.pages.blog.postsHeading}</h2>
        <ul>
          {posts.map((post) => (
            <li key={post.slug}>
              <span className="post-meta">{post.dateFormatted}</span> -{" "}
              <Link className="post-link" href={post.url}>
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      </ProseArticle>
    </PageShell>
  );
}
