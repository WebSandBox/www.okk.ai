# OKK

A static-first Markdown workspace built with Next.js and Markdown content.

## Architecture

- **Next.js App Router** renders the interface.
- **Markdown + YAML frontmatter** in content/site/ is the source of page content.
- **Static export** produces the out/ directory for GitHub Pages-compatible hosting.
- **Preview workflow** typechecks, builds, and uploads an artifact. It does not publish GitHub Pages or deploy Production.

## Local development

~~~bash
npm install
npm run dev
~~~

Open http://localhost:3000.

## Content

Edit content/site/home.md. The frontmatter supplies page metadata and the Markdown body is rendered in the workspace.

## Validation

~~~bash
npm run typecheck
npm run build
~~~

The Preview workflow runs these checks for the feature branch and pull requests targeting main.


## GitHub Pages release flow

The single `.github/workflows/pages.yml` pipeline runs TypeScript validation and a static Next.js build on pull requests and pushes. It uploads a short-lived build artifact and does not publish the site during normal CI.

A GitHub Pages deployment is a separate, manual release action:
1. Merge the reviewed change into `main` only after CI is green.
2. Open Actions → **OKK Pages Pipeline** → Run workflow on `main`.
3. Keep `deploy_pages` set to `false` for validation, or explicitly set it to `true` to authorize the Pages deployment.

The old Jekyll, Next.js sample, and static Pages deploy workflows have been removed from this migration branch. The previous placeholder CI workflow was replaced by the unified pipeline. No deployment is triggered by this migration commit.

<!-- CI trigger: verify unified Pages workflow -->
