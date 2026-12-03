# OKK UI follow-up: implementation and review plan

## Scope

This branch is based on `main` at `8d599a32ac196a3ef79c03f29ed8009810249ebb`. It isolates the next UI iteration from platform-module work.

The current page is a Next.js client-rendered landing page in `components/okk-pages.tsx`, with global styling in `app/globals.css`. This follow-up must preserve the existing OKK platform information architecture while improving fidelity, responsive behavior, accessibility, and working interactions.

## Reference fidelity gate

The requested Vercel-like reference was described in the project discussion, but its original HTML/CSS/JavaScript source or a stable reference URL is not present in this repository. Therefore this branch must not claim pixel parity or a faithful clone until the reference is supplied and captured. Do not invent missing page content or interactions and present them as reference-matched.

## Implementation work

1. Capture baseline screenshots at a 9:16 mobile viewport and a desktop viewport before changing layout.
2. Compare the current page against the approved reference when it becomes available; record section order, typography, spacing, colors, borders, breakpoints, menu behavior, navigation, and interaction states.
3. Refine the header and navigation: accessible menu toggle, opaque full-screen mobile overlay, body scroll locking, escape-to-close, focus handling, and hash navigation.
4. Make every visible control functional. In particular, implement clipboard behavior for code examples with success/failure feedback and keyboard access.
5. Audit responsive overflow, touch targets, text wrapping, reduced-motion behavior, semantic landmarks, and color contrast.
6. Keep the existing dark, square-edged OKK visual direction unless the approved reference explicitly requires otherwise.

## Acceptance criteria

- Mobile Safari layout has no horizontal overflow at 320–430 CSS px.
- Menu opens as an opaque overlay, locks background scrolling, supports Escape, and restores focus to its trigger.
- All anchors resolve to real sections or valid destinations.
- Copy controls copy the exact adjacent code text and expose accessible status feedback.
- Keyboard navigation and visible focus states work throughout.
- No console errors or hydration warnings in the tested routes.
- Typecheck, unit tests, and production build pass.
- Before/after screenshots and a concise diff summary are attached to the PR.
- No production deployment, DNS change, or merge is included in this branch.

## Review note

This commit establishes the implementation and verification contract only. UI source changes should be committed here after the reference is available and baseline behavior has been recorded.

## Preview checkpoint — 2026-12-03

- Cloudflare Pages project: `okk-www-preview`.
- Branch preview allowlist includes `feat/okk-ui-followup` and `feat/okk-module-integration`.
- The current UI branch preview is a baseline-only build because no original reference URL/source has been supplied and no UI source changes have been made.
- Do not treat the baseline preview as completion of the UI redesign.
