import fs from "node:fs";
import path from "node:path";

const ROOT_DIR = process.cwd();
const OUT_DIR = path.join(ROOT_DIR, "out");

const REQUIRED_FILES = [
  "CNAME",
  ".nojekyll",
  "index.html",
  "start-here/index.html",
  "blog/index.html",
  "blog/hello-world/index.html",
  "2026/10/22/hello-world.html",
  "learn/index.html",
  "about/index.html",
  "feed.xml",
  "icon.svg",
  "brand/vestment-mark.svg",
  "brand/vestment-mark-dark.svg",
  "brand/vestment-logo-horizontal.svg",
  "brand/vestment-logo-horizontal-dark.svg",
  "brand/vestment-logo-detailed.svg",
  "images/desktop/hero-backdrop.webp",
  "images/mobile/earnings.webp",
  "images/mobile/expenses.webp",
  "images/mobile/savings.webp",
  "images/mobile/investments.webp",
  "images/mobile/vacations.webp",
  "images/mobile/home.webp",
  "images/mobile/education.webp",
  "images/mobile/independence.webp",
];

const errors = [];

for (const relPath of REQUIRED_FILES) {
  const fullPath = path.join(OUT_DIR, ...relPath.split("/"));
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing required export file: out/${relPath}`);
  }
}

// Verify exported CNAME matches custom domain.
const outCnamePath = path.join(OUT_DIR, "CNAME");
if (fs.existsSync(outCnamePath)) {
  const cname = fs.readFileSync(outCnamePath, "utf8").trim();
  if (cname !== "vestment.in") {
    errors.push(`Unexpected out/CNAME value: "${cname}" (expected "vestment.in")`);
  }
}

// Collect all exported HTML files and verify local root-relative href/src targets resolve inside out/.
function collectHtmlFiles(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectHtmlFiles(full, results);
    } else if (entry.name.endsWith(".html")) {
      results.push(full);
    }
  }
  return results;
}

function resolveOutTarget(rawUrl) {
  const clean = rawUrl.split("#")[0].split("?")[0];
  if (!clean || clean === "/") {
    return path.join(OUT_DIR, "index.html");
  }
  const rel = clean.replace(/^\/+/, "");
  const directPath = path.join(OUT_DIR, ...rel.split("/"));
  if (fs.existsSync(directPath) && fs.statSync(directPath).isFile()) {
    return directPath;
  }
  const indexPath = path.join(directPath, "index.html");
  if (fs.existsSync(indexPath) && fs.statSync(indexPath).isFile()) {
    return indexPath;
  }
  return null;
}

const htmlFiles = collectHtmlFiles(OUT_DIR);
const attrPattern = /\b(?:href|src|srcset)="([^"]+)"/g;

for (const htmlFile of htmlFiles) {
  const relHtml = path.relative(OUT_DIR, htmlFile);
  const content = fs.readFileSync(htmlFile, "utf8");
  for (const match of content.matchAll(attrPattern)) {
    const rawValue = match[1];
    const candidates = rawValue
      .split(",")
      .map((part) => part.trim().split(/\s+/)[0])
      .filter(Boolean);

    for (const candidate of candidates) {
      if (!candidate.startsWith("/") || candidate.startsWith("//")) {
        continue;
      }
      if (!resolveOutTarget(candidate)) {
        errors.push(`Broken local link/asset in out/${relHtml}: "${candidate}"`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error("Static export verification failed:");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `Static export verified: ${REQUIRED_FILES.length} required files present, ${htmlFiles.length} HTML files checked with 0 broken local links/assets.`,
);
