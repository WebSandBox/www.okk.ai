# OKK platform module integration plan

## Baseline and constraints

This branch is based on `main` at `8d599a32ac196a3ef79c03f29ed8009810249ebb`. The application currently uses Next.js 15, React 19, and a lightweight dependency set. Module work must remain separate from UI redesign.

The upstream repositories were reviewed for licensing, runtime assumptions, dependency coupling, and reusable patterns. No upstream repository should be vendored wholesale.

## Candidate modules and disposition

| Candidate | License | Reusable value | Integration decision |
| --- | --- | --- | --- |
| `vercel-labs/skills` | MIT | Skill discovery, validation, sanitization, version pinning, lockfile and install pipeline patterns | Highest priority; adapt a Worker-safe registry contract and UI/API boundary. Its Node CLI uses filesystem, archive and process APIs and cannot run directly in a Cloudflare Worker. |
| `zskbot/ai-chatbot-gateway` | Apache-2.0 | Streaming chat UX, session ownership checks, resumable-stream patterns | High priority; reimplement against OKK's own server boundary. Do not import its full Next/Postgres/Redis/Vercel-coupled app. |
| `zskbot/personal-agent-template` | MIT | Principal-scoped threads, memory and tool registry patterns | Medium; architecture reference only, not a Nuxt/Better Auth/Postgres dependency. |
| `OCodejs/workflow` | Apache-2.0 | Durable execution, retries, replay and event-log concepts | Medium/PoC; Node module-loading and runtime assumptions are not Cloudflare Worker compatible as-is. |
| `hickford/git-credential-oauth` | Apache-2.0 | Browserless developer credential helper | Optional local developer tool only; do not use its broad `repo`, `gist`, and `workflow` scopes as OKK web authentication. Prefer a least-privilege GitHub App. |
| `vercel-labs/iwsdk-v0-template` | Apache-2.0 | Three.js/WebXR spatial interface example | Optional isolated extension; not part of the platform core. |
| `zskbot/ai-test-clone` | Apache-2.0 | AI SDK provider/API patterns and tests | Reference-only; upstream-scale monorepo and newer framework versions are not a direct dependency target. |
| `zskbot/vercel` | Apache-2.0 | CLI, deployment and AI Gateway API patterns | Reference-only; this is a Vercel CLI/infrastructure monorepo, not the vercel.com website frontend. |

## Proposed architecture

### Skills Registry

- Define a provider-neutral registry record: stable ID, name, version, source, license, integrity metadata, capabilities, and validation status.
- Keep discovery/catalog reads separate from installation or execution.
- Validate source origin, archive paths, size limits, and declared capabilities before accepting an artifact.
- Pin versions and record integrity evidence; never execute untrusted skill code in the request-serving Worker.
- Start with a read-only catalog endpoint and fixture-backed tests. Add install workflows only after the execution boundary is selected.

### AI Chat

- Define an OKK-owned chat API contract for thread creation, message submission, streaming events, cancellation, and error states.
- Enforce authenticated principal ownership for every thread and message operation.
- Keep provider credentials server-side; do not expose gateway keys in browser bundles.
- Add per-principal rate limits and explicit retention boundaries before enabling persistence.
- Start with a provider adapter interface and mocked streaming tests; select a provider only after cost and deployment constraints are documented.

### Personal Agent and workflow execution

- Keep agent memory and threads partitioned by authenticated principal.
- Treat tools as allow-listed capabilities with explicit input schemas and audit events.
- Do not embed the Node-oriented workflow runtime into Cloudflare Workers without a compatibility proof. Evaluate a Worker-compatible orchestration adapter or external durable execution service first.

### GitHub integration

- Prefer a GitHub App with narrowly scoped repository permissions and installation-scoped tokens.
- Keep installation tokens server-side, short-lived, and isolated by repository/installation.
- Do not reuse broad personal OAuth scopes as the platform's authentication model.

## Delivery sequence

1. **Contract and threat model:** define registry/chat data contracts, trust boundaries, ownership model, and error semantics.
2. **Skills catalog read path:** fixture-backed catalog and validation metadata; no code execution.
3. **Chat API skeleton:** mocked provider adapter, ownership tests, streaming protocol tests.
4. **Runtime compatibility spike:** test workflow orchestration and agent tools independently of the request-serving Worker.
5. **GitHub App design:** permission matrix and token lifecycle; no secrets committed.
6. **Integration verification:** typecheck, tests, build, security review, and Cloudflare Preview only after the implementation is ready.

## Explicit non-goals

- No wholesale upstream repository imports.
- No new paid services or provider selection without a cost review.
- No Supabase dependency.
- No production deploy, DNS change, secret rotation, database migration, or merge in this work.
- The first implementation is a catalog only; it does not claim upstream skill installation or execution.

## Implementation checkpoint — 2026-12-03

- Delivered a static `/skills/` catalog with eight reviewed upstream references, source links, license/runtime/category metadata, status labels, search, and category filters.
- Added pure metadata validation and search helpers plus four Node unit tests.
- Added links from the homepage Plugins card and developer extension card.
- GitHub Actions run `47033010024`: unit tests, TypeScript validation, static build, and Pages artifact preparation completed successfully. Manual GitHub Pages deployment was skipped as intended.
- Cloudflare Preview deployment is queued for commit `46b5ed0ea6ac45781e3ba437b571d4e705ce1599`; deployment-stage success and HTTP smoke tests remain pending.
- AI Chat preview scaffold is now present at `/chat/`, with a protected Cloudflare Pages Function at `POST /api/chat` and ReplitLM private-upstream contract. The composer stays disabled until authentication, a verified zero-cost inference host, and Preview-only secrets exist. No live inference, prompt persistence, or paid provider is enabled.
