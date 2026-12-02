# OKK — Markdown Workspace

A static-first Markdown editor built with Next.js. Write Markdown, preview rendered output live, and export portable `.md` files.

**Live site:** https://websandbox.github.io/www.okk.ai/

## Features
- Split-pane Markdown editor and sanitized live preview
- Mobile Write / Preview tabs
- Formatting toolbar and shortcuts for bold, italic, and links
- Word and character counters
- Local draft recovery in browser storage
- Export the current document as a Markdown file
- Static GitHub Pages output; no server runtime

## Architecture
- Next.js App Router owns the application and static export.
- `content/site/home.md` supplies landing-page copy and initial Markdown.
- `components/markdown-workspace.tsx` implements the editor.
- `lib/editor-utils.mjs` contains pure editor helpers with Node.js tests.
- DOMPurify sanitizes rendered Markdown HTML.
- GitHub Pages serves the generated `out/` directory.

The former Jekyll / standalone HTML editor has been consolidated into Next.js. Duplicate Jekyll source, vendor editor assets, and unused Vercel deployment configuration are removed by this migration.

## Requirements
- Node.js 22
- npm

## Local development
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Content
Edit `content/site/home.md`. Frontmatter fields `title`, `description`, and `eyebrow` supply page metadata; the Markdown body supplies the initial document.

## Validation
```bash
npm run test
npm run typecheck
npm run build
```
CI runs unit tests, TypeScript validation, and static build in parallel. GitHub Pages deployment is a separate manual release action.

## GitHub Pages release
1. Review and merge the pull request only after required checks pass.
2. Open **Actions → OKK Pages Pipeline → Run workflow** on `main`.
3. Set `deploy_pages=true` only when explicitly authorizing a Pages release.

Normal push / pull-request CI validates and uploads artifacts; it does not publish the site.

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).
