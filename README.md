# vestment.in — paradise

[vestment.in](https://vestment.in/) is a financial education website about investing in support of everyday needs, long-term goals, and life beyond our earning years. Its source lives in [in-vestment/paradise](https://github.com/in-vestment/paradise).

The frontend lives inside [`web/`](web/) and is built with **Next.js (React + TypeScript, static export)**, scoped **CSS Modules**, and **Markdown content** — designed for native development across **Windows, macOS, and Ubuntu**, zero-cost GitHub Pages hosting today, and a clean sibling layout for future **AWS `backend/` and `infra/`** folders.

Read [AGENTS.md](AGENTS.md) before contributing. It defines project safeguards, approval requirements, and the Git workflow.

---

## 1. Local Development Setup (Windows, macOS & Ubuntu)

Only **Git** and **Node.js LTS** (`>= 22`, pinned to `26` in `web/.nvmrc`) are required — no Ruby, Docker, or WSL2 needed.

### Install Node.js

- **macOS (Homebrew):**
  ```bash
  brew install node
  ```
- **Windows (PowerShell via `winget`, or download from [nodejs.org](https://nodejs.org/)):**
  ```powershell
  winget install OpenJS.NodeJS.LTS
  ```
- **Ubuntu:**
  Use `fnm` / `nvm` or the official NodeSource LTS repository so you have Node `>= 22`:
  ```bash
  node -v
  npm -v
  ```

### Clone, Install & Run (Same Commands on All 3 OSes)

```bash
git clone https://github.com/in-vestment/paradise.git
cd paradise/web
npm install
npm run dev
```

Open [http://localhost:3000/](http://localhost:3000/). Changes hot-reload automatically.

### Build & Preview Production Static Export

From `paradise/web`:

```bash
npm run verify
npm run preview
```

- `npm run verify` runs ESLint, TypeScript typecheck (`next typegen && tsc --noEmit`), Next.js static export (`web/out/`), legacy URL redirect generation, and automated link/asset checks.
- `npm run preview` serves the exact static `web/out/` directory at [http://127.0.0.1:4173/](http://127.0.0.1:4173/) (matching what GitHub Pages deploys).

### Cross-OS Line Endings & Editor Hygiene

`.gitattributes` enforces `LF` line endings and marks binary images safely across Windows, macOS, and Ubuntu. `.editorconfig` standardizes UTF-8 and 2-space indentation, and `.vscode/settings.json` nests config files under `package.json` and hides generated build folders.

---

## 2. Repository Map

```text
paradise/
├── .github/workflows/       # PR CI verification & GitHub Pages deploy
├── .vscode/                 # Shared editor file nesting & build-folder excludes
├── web/                     # Next.js frontend (self-contained)
│   ├── content/             # Markdown pages, blog posts, and Learn curriculum/lessons
│   ├── public/              # Static assets copied to out/ (CNAME, .nojekyll, images/)
│   ├── scripts/             # Legacy redirects, export verifier, local preview server
│   └── src/                 # App Router pages, modular components, data, lib, styles
├── AGENTS.md                # Engineering guidelines & Git approval rules
└── README.md                # Setup, architecture, and authoring guide
```

| Path | Purpose |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Engineering guidelines, testing rules, and Git approval boundaries. |
| [.github/workflows/ci.yml](.github/workflows/ci.yml) | PR verification workflow (`git diff --check` + `npm run verify` in `web/`). |
| [.github/workflows/deploy.yml](.github/workflows/deploy.yml) | Publishes `web/out/` to GitHub Pages on push to `main`. |
| [web/next.config.ts](web/next.config.ts) | Static export (`output: "export"`), `trailingSlash: true`, unoptimized images. |
| [web/package.json](web/package.json) | Scripts (`dev`, `build`, `preview`, `lint`, `typecheck`, `verify`) and dependencies. |
| [web/public/](web/public/) | Static assets copied directly to `web/out/`: `CNAME`, `.nojekyll`, and `images/`. |
| [web/content/pages/](web/content/pages/) | Markdown source for `/start-here/` and `/about/`. |
| [web/content/posts/](web/content/posts/) | Markdown blog posts (`YYYY-MM-DD-slug.md`) driving `/blog/`, `/`, and `/feed.xml`. |
| [web/content/learn/](web/content/learn/) | `curriculum.json` (groups/lessons) and `lessons/<id>.md` Markdown lessons. |
| [web/src/app/](web/src/app/) | Next.js App Router routes (`/`, `/start-here/`, `/blog/`, `/blog/[slug]/`, `/learn/`, `/about/`, `/feed.xml`). |
| [web/src/components/](web/src/components/) | Modular UI components (`layout/`, `landing/`, `learn/`) with scoped CSS Modules. |
| [web/src/data/](web/src/data/) | Typed site config, navigation links, and landing page structured content. |
| [web/src/lib/](web/src/lib/) | Build-time Markdown/post/Learn loaders (`markdown.ts`, `posts.ts`, `learn.ts`) and future AWS API client boundary. |
| [web/src/styles/](web/src/styles/) | Shared design tokens (`tokens.css`) and global base/typography styles (`globals.css`). |
| [web/scripts/](web/scripts/) | Post-build legacy URL redirects (`postbuild-legacy-redirects.mjs`), export verifier (`verify-export.mjs`), and local preview server (`preview-out.mjs`). |

---

## 3. Authoring Content (No React Code Changes Needed)

### Add a Blog Post

Create `web/content/posts/YYYY-MM-DD-your-slug.md`:

```markdown
---
title: "Your Post Title"
date: 2026-12-20
category: "Investing Basics"
---

Write your post in standard Markdown here.
```

The post automatically appears on `/blog/`, in the homepage latest-articles grid (top 3), and in `/feed.xml`. Set `draft: true` to hide an unfinished post from production builds.

### Add or Update a Learn Lesson

1. Ensure the lesson ID is listed in [web/content/learn/curriculum.json](web/content/learn/curriculum.json).
2. Create `web/content/learn/lessons/<lesson-id>.md` with YAML front matter (`lead`, optional `video` with `youtubeId`) and `## Overview`, `## The Problem`, `## The Principle`, `## Practical Application`, `## Key Takeaways` headings. Use `:::callout ♧ ... :::` for highlighted callout boxes (see [web/content/learn/lessons/why-invest.md](web/content/learn/lessons/why-invest.md) as a template).
3. To enable a YouTube video on any lesson, set `video.youtubeId` to the 11-character YouTube video ID.

---

## 4. Git Workflow & Pull Requests

1. Start from an up-to-date `main` and create a feature branch:
   ```bash
   git switch main
   git fetch origin
   git pull --ff-only origin main
   git switch -c feat/short-description
   ```
2. Make focused changes, then validate locally:
   ```bash
   cd web
   npm run verify
   cd ..
   git diff --check
   ```
3. Check responsive layouts (`320, 390, 759, 760, 850, 851, 1024, 1440px`), keyboard navigation, reduced-motion, and interactive states via `npm run preview` (inside `web/`).
4. After explicit approval, commit, push, and open a Pull Request targeting `main`. Wait for the **CI Verification** check to pass, review, and use **Squash and merge**.
5. After merging, verify the **Deploy to GitHub Pages** workflow succeeded and smoke-test live [https://vestment.in](https://vestment.in/).

---

## 5. Deployment (GitHub Pages Today → AWS Tomorrow)

- **GitHub Pages:** In GitHub **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. Pushing or merging to `main` runs `.github/workflows/deploy.yml`, verifies the build inside `web/`, and publishes `web/out/` (including `CNAME` and `.nojekyll`) to `https://vestment.in`.
- **Future AWS Backend:** Add sibling `backend/` (Lambda/API) and `infra/` (CDK/Terraform/SAM) folders at the repo root without touching `web/`'s toolchain. Client components inside `web/` can call AWS APIs via `NEXT_PUBLIC_*` environment variables and typed modules under `web/src/lib/`.
