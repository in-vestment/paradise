import type { ReactNode } from "react";

interface ProseArticleProps {
  title: string;
  meta?: ReactNode;
  html?: string;
  children?: ReactNode;
}

export function ProseArticle({ title, meta, html, children }: ProseArticleProps) {
  return (
    <article className="post">
      <header className="post-header">
        <h1 className="post-title">{title}</h1>
        {meta && <p className="post-meta">{meta}</p>}
      </header>
      {html ? (
        <div className="post-content" dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <div className="post-content">{children}</div>
      )}
    </article>
  );
}
