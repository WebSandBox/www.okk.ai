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
