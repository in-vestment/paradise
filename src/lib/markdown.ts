import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const CONTENT_ROOT = path.join(process.cwd(), "content");

export interface MarkdownPage {
  slug: string;
  title: string;
  description?: string;
  html: string;
}

export function renderMarkdown(source: string): string {
  return marked.parse(source, { async: false }) as string;
}

export function getStaticPage(slug: string): MarkdownPage {
  const filePath = path.join(CONTENT_ROOT, "pages", `${slug}.md`);
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: typeof data.title === "string" ? data.title : slug,
    description: typeof data.description === "string" ? data.description : undefined,
    html: renderMarkdown(content),
  };
}
