import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ROOT_DIR = process.cwd();
const POSTS_DIR = path.join(ROOT_DIR, "content", "posts");
const OUT_DIR = path.join(ROOT_DIR, "out");
const SITE_URL = "https://vestment.in";

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildRedirectHtml(targetPath, title) {
  const canonicalUrl = `${SITE_URL}${targetPath}`;
  const safeTarget = escapeHtml(targetPath);
  const safeCanonical = escapeHtml(canonicalUrl);
  const safeTitle = escapeHtml(title);

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${safeTitle} | in.vestment</title>
  <link rel="canonical" href="${safeCanonical}">
  <meta http-equiv="refresh" content="0; url=${safeTarget}">
  <meta name="robots" content="noindex">
</head>
<body>
  <p>Redirecting to <a href="${safeTarget}">${safeTitle}</a>…</p>
</body>
</html>
`;
}

if (!fs.existsSync(POSTS_DIR) || !fs.existsSync(OUT_DIR)) {
  process.exit(0);
}

const files = fs.readdirSync(POSTS_DIR).filter((file) => file.endsWith(".md"));

for (const file of files) {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data } = matter(raw);

  if (data.draft === true || typeof data.legacyUrl !== "string") {
    continue;
  }

  const legacyPath = data.legacyUrl.replace(/^\/+/, "");
  if (!legacyPath || legacyPath.includes("..")) {
    continue;
  }

  const slug =
    typeof data.slug === "string" && data.slug.trim().length > 0
      ? data.slug.trim()
      : file.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, "");
  const title = typeof data.title === "string" ? data.title : slug;
  const targetPath = `/blog/${slug}/`;

  const outputPath = path.join(OUT_DIR, ...legacyPath.split("/"));
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, buildRedirectHtml(targetPath, title), "utf8");
}
