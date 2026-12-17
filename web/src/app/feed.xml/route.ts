import { siteConfig } from "@/data/siteConfig";
import { getAllPosts } from "@/lib/posts";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapCdata(value: string): string {
  return `<![CDATA[${value.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;
}

export function GET() {
  const posts = getAllPosts();
  const updated = posts[0]?.dateIso ?? new Date().toISOString();
  const feedUrl = `${siteConfig.url}/feed.xml`;

  const entries = posts
    .map((post) => {
      const absoluteUrl = `${siteConfig.url}${post.url}`;
      const entryId = `${siteConfig.url}/blog/${post.slug}`;
      return [
        "  <entry>",
        `    <title type="html">${escapeXml(post.title)}</title>`,
        `    <link href="${escapeXml(absoluteUrl)}" rel="alternate" type="text/html" title="${escapeXml(post.title)}" />`,
        `    <published>${post.dateIso}</published>`,
        `    <updated>${post.dateIso}</updated>`,
        `    <id>${escapeXml(entryId)}</id>`,
        `    <content type="html" xml:base="${escapeXml(absoluteUrl)}">${wrapCdata(post.html)}</content>`,
        `    <summary type="html">${wrapCdata(post.excerpt)}</summary>`,
        "  </entry>",
      ].join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="utf-8"?>',
    '<feed xmlns="http://www.w3.org/2005/Atom">',
    `  <link href="${escapeXml(feedUrl)}" rel="self" type="application/atom+xml" />`,
    `  <link href="${escapeXml(siteConfig.url)}/" rel="alternate" type="text/html" />`,
    `  <updated>${updated}</updated>`,
    `  <id>${escapeXml(feedUrl)}</id>`,
    `  <title type="html">${escapeXml(siteConfig.name)}</title>`,
    `  <subtitle>${escapeXml(siteConfig.defaultDescription)}</subtitle>`,
    entries,
    "</feed>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/atom+xml; charset=utf-8",
    },
  });
}
