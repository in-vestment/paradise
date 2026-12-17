# Vestment Engineering Guidelines

## Project

- Website: https://vestment.in
- Repository: https://github.com/in-vestment/paradise
- Layout: Monorepo-ready structure with the frontend app under `web/` (leaving room for future `backend/` and `infra/` AWS folders).
- Frontend Stack: Next.js (App Router, static export), React, TypeScript, CSS Modules, Markdown content.
- Local development targets **Windows, macOS, and Ubuntu** natively using Node.js LTS (see `web/.nvmrc`).
- Production is deployed from the `main` branch via GitHub Actions to GitHub Pages (`web/out`).
- Preserve existing website functionality and content.

## Architecture

- Prefer shared layout components (`SiteHeader`, `SiteFooter`, `PageShell`, `ProseArticle`) and CSS Modules over duplicated markup or global styles.
- Keep content separated from code: blog posts live in `web/content/posts/`, static pages in `web/content/pages/`, and Learn curriculum/lessons in `web/content/learn/`.
- Maintain consistent navigation and branding across all pages.
- Keep desktop and mobile experiences functional.
- Preserve the homepage branding animation and reduced-motion fallbacks.
- Preserve Learn lessons, hash navigation (`#<lesson-id>`), sidebar search, tabs, mobile drawer, and blog/RSS content.
- Avoid introducing unnecessary frameworks or dependencies without approval.

## Development Process

1. Understand the requirement and inspect the relevant code.
2. Explain the root cause or current architecture.
3. Propose a minimal implementation plan.
4. Wait for explicit approval before editing files.
5. Implement only the approved scope.
6. Validate the changes and report results.
7. Present the diff for review.

## Change Management

- Keep changes small, focused, and reviewable.
- Do not modify unrelated files.
- Do not rewrite working functionality unnecessarily.
- Do not alter domain (`web/public/CNAME`), DNS, hosting, or deployment configuration without approval.
- Do not modify `web/package-lock.json` outside approved dependency work.
- Preserve accessibility and responsive behavior.

## Testing

For relevant changes (run inside `web/` or with `npm --prefix web`):

- Run `npm run verify` (runs `eslint`, `next typegen && tsc --noEmit`, `next build`, legacy redirects, and static export link/asset verification).
- Run `git diff --check`.
- Preview the static build locally with `npm run preview` (or `npm run dev`).
- Test desktop and mobile layouts (`320, 390, 759, 760, 850, 851, 1024, 1440px`).
- Check navigation, scrolling, anchors, reduced-motion, no-JS fallback, and keyboard interactions.
- Test Learn-specific functionality when modifying Learn.
- Check homepage animation when modifying shared styles or hero components.
- Report which tests passed, failed, or were not run.
- Never claim a test passed unless it was executed.

## Git and GitHub Workflow

- Start changes from an up-to-date `main`.
- Use a descriptive feature branch (`feat/`, `fix/`, `refactor/`, `docs/`, `chore/`).
- Never commit directly to `main`.
- Do not commit, push, create PRs, merge, delete branches,
  or deploy without explicit user approval.
- Stage only approved files.
- Use descriptive commit messages.
- Create pull requests targeting `main`.
- Prefer squash merges after review.
- Keep the PR history as the record of each change.

## Communication

- Explain proposed changes before implementation.
- State assumptions, risks, and tradeoffs.
- Prefer simple solutions over unnecessary complexity.
- Summarize changed files and validation results.
- Ask for clarification when requirements are ambiguous.
