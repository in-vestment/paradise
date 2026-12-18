import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { ArticleSummary } from "@/data/landing";
import { strings } from "@/data/strings";
import { renderMarkdown } from "./markdown";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export interface BlogPost extends ArticleSummary {
  slug: string;
  legacyUrl?: string;
  dateTimestamp: number;
  html: string;
}

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

function parseDateParts(rawDate: unknown, filename: string): {
  iso: string;
  formatted: string;
  timestamp: number;
} {
  let isoDate = "";

  if (rawDate instanceof Date && !Number.isNaN(rawDate.getTime())) {
    isoDate = rawDate.toISOString().slice(0, 10);
  } else if (typeof rawDate === "string" && /^\d{4}-\d{2}-\d{2}/.test(rawDate.trim())) {
    isoDate = rawDate.trim().slice(0, 10);
  } else {
    const match = filename.match(/^(\d{4}-\d{2}-\d{2})-/);
    if (match) {
      isoDate = match[1];
    }
  }

  const [yearStr, monthStr, dayStr] = isoDate.split("-");
  const year = Number(yearStr) || 1970;
  const monthIndex = Math.max(0, Math.min(11, (Number(monthStr) || 1) - 1));
  const day = Number(dayStr) || 1;
  const paddedMonth = String(monthIndex + 1).padStart(2, "0");
  const paddedDay = String(day).padStart(2, "0");

  return {
    iso: `${year}-${paddedMonth}-${paddedDay}T00:00:00+00:00`,
    formatted: `${MONTH_NAMES[monthIndex]} ${day}, ${year}`,
    timestamp: Date.UTC(year, monthIndex, day),
  };
}

function deriveSlug(filename: string, frontMatterSlug: unknown): string {
  if (typeof frontMatterSlug === "string" && frontMatterSlug.trim().length > 0) {
    return frontMatterSlug.trim();
  }
  return filename.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, "");
}

function stripHtmlAndTruncate(html: string, maxWords: number): string {
  const plainText = html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const words = plainText.split(" ").filter(Boolean);
  if (words.length <= maxWords) {
    return plainText;
  }
  return `${words.slice(0, maxWords).join(" ")}...`;
}

function resolveCategory(data: Record<string, unknown>): string {
  const raw = data.categories ?? data.category;
  if (Array.isArray(raw) && raw.length > 0 && typeof raw[0] === "string") {
    return raw[0].replace(/-/g, " ");
  }
  if (typeof raw === "string" && raw.trim().length > 0) {
    return raw.trim().replace(/-/g, " ");
  }
  return strings.pages.blog.defaultCategory;
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }

  const filenames = fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"));

  const posts: BlogPost[] = [];

  for (const filename of filenames) {
    const fullPath = path.join(POSTS_DIR, filename);
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(raw);

    if (data.draft === true) {
      continue;
    }

    const slug = deriveSlug(filename, data.slug);
    const date = parseDateParts(data.date, filename);
    const html = renderMarkdown(content);
    const excerpt =
      typeof data.description === "string" && data.description.trim().length > 0
        ? data.description.trim()
        : stripHtmlAndTruncate(html, 27);

    posts.push({
      slug,
      url: `/blog/${slug}/`,
      legacyUrl:
        typeof data.legacyUrl === "string" && data.legacyUrl.startsWith("/")
          ? data.legacyUrl
          : undefined,
      title: typeof data.title === "string" ? data.title : slug,
      excerpt,
      dateIso: date.iso,
      dateFormatted: date.formatted,
      dateTimestamp: date.timestamp,
      category: resolveCategory(data),
      html,
    });
  }

  return posts.sort((a, b) => b.dateTimestamp - a.dateTimestamp);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}
