# OKK UI follow-up: implementation and review plan

## Scope

This branch is based on `main` at `8d599a32ac196a3ef79c03f29ed8009810249ebb`. It isolates the UI follow-up from platform-module work.

## Approved reference source

The user supplied the complete original AUTOBOT HTML/CSS/JavaScript in the conversation on 2026-12-03. The reference defines:
- White, mobile-first prompt composer with AUTOBOT mark and compact header.
- Left slide-in navigation, Recent History empty state, toast feedback and quick prompt tiles.
- Chat history and a staged “Thinking” state after prompt submission.
- Full-screen dark workspace with Code and Preview tabs.
- A generated HTML demo document displayed as source and sandboxed preview.

The source is a standalone AUTOBOT prototype, while the existing OKK root route is the developer-platform landing page. To avoid replacing the OKK information architecture without approval, the reference implementation is isolated at `/autobot`. The existing root route is unchanged.

## Implementation

- Added `app/autobot/page.tsx` and `components/autobot-studio.tsx`.
- Added scoped styles in `components/autobot-studio.module.css`; no global theme changes.
- Recreated the reference composition, responsive prompt area, quick actions, sidebar overlay, toast states, chat history, Thinking progress, and Code/Preview workspace.
- Improved accessibility with labelled controls, live status announcements, Escape-to-close, reduced-motion support, and a sandboxed preview iframe.
- User prompt text is HTML-escaped before insertion into the generated demo document.
- This route is explicitly a local UI demo: it does not call an AI provider, upload files, persist chat history, or execute remote code. The model selector/settings/profile/upload controls provide demo feedback only.

## Acceptance criteria

- Mobile Safari layout has no horizontal overflow at 320–430 CSS px.
- Menu opens as an overlay, locks background scrolling, and supports Escape.
- Code and Preview tabs display the generated HTML and a sandboxed iframe.
- Prompt submission works by button or Enter; quick prompts populate the same flow.
- Prompt content is escaped before it enters the preview document.
- Keyboard focus and reduced-motion behavior are supported.
- Typecheck, unit tests, production build, and Preview deployment must pass before claiming CI completion.
- Browser-level visual inspection must be recorded separately; a successful build is not proof of pixel parity.

## Preview and validation

- Target route: `/autobot/` on the `feat/okk-ui-followup` Cloudflare Pages Preview.
- GitHub Actions run for implementation commit `f68e067f9a2462a1b7cc3c7f95a4fa9517551b44` was observed pending/in progress at the time of this update.
- Browser-level HTTP/visual inspection has not yet been confirmed from this environment.

## Safety

- No changes to `main`, no PR merge, no Production deploy, and no DNS change.
- No secrets, database migrations, or external inference configuration were added.
