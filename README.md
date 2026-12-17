# vestment.in — paradise

[vestment.in](https://vestment.in/) is a financial education website about investing in support of everyday needs, long-term goals, and life beyond our earning years. Its source lives in [in-vestment/paradise](https://github.com/in-vestment/paradise).

The site is built with **Next.js (React + TypeScript, static export)**, scoped **CSS Modules**, and **Markdown content**, designed for native development across **Windows, macOS, and Ubuntu**, zero-cost GitHub Pages hosting today, and straightforward integration with an **AWS backend** in the future.

Read [AGENTS.md](AGENTS.md) before contributing. It defines project safeguards, approval requirements, and the Git workflow.

---

## 1. Local Development Setup (Windows, macOS & Ubuntu)

Only **Git** and **Node.js LTS** (`>= 22`, pinned to `26` in `.nvmrc`) are required — no Ruby, Docker, or WSL2 needed.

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
cd paradise
npm install
npm run dev
```

Open [http://localhost:3000/](http://localhost:3000/). Changes hot-reload automatically.

### Build & Preview Production Static Export

```bash
npm run verify
npm run preview
```

- `npm run verify` runs ESLint, TypeScript typecheck (`next typegen && tsc --noEmit`), Next.js static export (`out/`), legacy URL redirect generation, and automated link/asset checks.
- `npm run preview` serves the exact static `out/` directory at [http://127.0.0.1:4173/](http://127.0.0.1:4173/) (matching what GitHub Pages deploys).

### Cross-OS Line Endings & Formatting

`.gitattributes` enforces `LF` line endings and marks binary images safely across Windows, macOS, and Ubuntu. `.editorconfig` standardizes UTF-8 and 2-space indentation across editors.

---

## 2. Repository Map

| Path | Purpose |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Engineering guidelines, testing rules, and Git approval boundaries. |
| [next.config.ts](next.config.ts) | Static export (`output: "export"`), `trailingSlash: true`, unoptimized images. |
| [package.json](package.json) | Scripts (`dev`, `build`, `preview`, `lint`, `typecheck`, `verify`) and dependencies. |
| [.github/workflows/ci.yml](.github/workflows/ci.yml) | PR verification workflow (`git diff --check` + `npm run verify`). |
| [.github/workflows/deploy.yml](.github/workflows/deploy.yml) | Publishes `out/` to GitHub Pages on push to `main`. |
| [public/](public/) | Static assets copied directly to `out/`: `CNAME`, `.nojekyll`, and `images/`. |
| [content/pages/](content/pages/) | Markdown source for `/start-here/` and `/about/`. |
| [content/posts/](content/posts/) | Markdown blog posts (`YYYY-MM-DD-slug.md`) driving `/blog/`, `/`, and `/feed.xml`. |
| [content/learn/](content/learn/) | `curriculum.json` (groups/lessons) and `lessons/<id>.md` Markdown lessons. |
| [src/app/](src/app/) | Next.js App Router routes (`/`, `/start-here/`, `/blog/`, `/blog/[slug]/`, `/learn/`, `/about/`, `/feed.xml`). |
| [src/components/](src/components/) | Modular UI components (`layout/`, `landing/`, `learn/`) with scoped CSS Modules. |
| [src/data/](src/data/) | Typed site config, navigation links, and landing page structured content. |
| [src/lib/](src/lib/) | Build-time Markdown/post/Learn loaders (`markdown.ts`, `posts.ts`, `learn.ts`) and future AWS API client boundary. |
| [src/styles/](src/styles/) | Shared design tokens (`tokens.css`) and global base/typography styles (`globals.css`). |
| [scripts/](scripts/) | Post-build legacy URL redirects (`postbuild-legacy-redirects.mjs`), export verifier (`verify-export.mjs`), and local preview server (`preview-out.mjs`). |

[UPDATE_GUIDE.md](UPDATE_GUIDE.md) and [VALIDATION.md](VALIDATION.md) are retained as historical context from the earlier Jekyll homepage update.

---

## 3. Authoring Content (No React Code Changes Needed)

### Add a Blog Post

Create `content/posts/YYYY-MM-DD-your-slug.md`:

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

1. Ensure the lesson ID is listed in [content/learn/curriculum.json](content/learn/curriculum.json).
2. Create `content/learn/lessons/<lesson-id>.md` with YAML front matter (`lead`, optional `video` with `youtubeId`) and `## Overview`, `## The Problem`, `## The Principle`, `## Practical Application`, `## Key Takeaways` headings. Use `:::callout ♧ ... :::` for highlighted callout boxes (see [content/learn/lessons/why-invest.md](content/learn/lessons/why-invest.md) as a template).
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
   npm run verify
   git diff --check
   ```
3. Check responsive layouts (`320, 390, 759, 760, 850, 851, 1024, 1440px`), keyboard navigation, reduced-motion, and interactive states via `npm run preview`.
4. After explicit approval, commit, push, and open a Pull Request targeting `main`. Wait for the **CI Verification** check to pass, review, and use **Squash and merge**.
5. After merging, verify the **Deploy to GitHub Pages** workflow succeeded and smoke-test live [https://vestment.in](https://vestment.in/).

---

## 5. Deployment (GitHub Pages Today → AWS Tomorrow)

- **GitHub Pages:** In GitHub **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. Pushing or merging to `main` runs `.github/workflows/deploy.yml`, verifies the build, and publishes `out/` (including `CNAME` and `.nojekyll`) to `https://vestment.in`.
- **Future AWS Backend:** Client components can call AWS APIs (API Gateway + Lambda, Cognito, AppSync, etc.) via environment variables (`NEXT_PUBLIC_*`) and typed modules under `src/lib/`. If full SSR or server API routes are needed later, the same Next.js codebase can deploy directly to AWS Amplify or ECS without rewriting UI components.
