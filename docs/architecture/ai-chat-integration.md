# OKK AI Chat — integration boundary

## Decision

The first model adapter is ReplitLM `replit-code-v1-3b`, following the existing OKK zero-budget decision. It is a code-completion model, not a general-purpose conversational model. The model repository is archived, model weights are approximately 10.4 GB, and inference requires a separate GPU-capable runtime. Do not load weights in Next.js or a Cloudflare Worker.

## Current implementation

- `/chat/`: Preview-only chat workspace. It stores draft text in component state and offers local copy; it does not send or persist prompts.
- `POST /api/chat`: Cloudflare Pages Function contract for a private ReplitLM-compatible inference endpoint.
- Request bounds: prompt 1–8,000 characters, maxNewTokens 1–128, temperature 0–1.2, request body 16 KiB maximum.
- Authentication: server-side `OKK_CHAT_API_KEY` bearer secret, compared using SHA-256 digests; no browser-side secret.
- Upstream: private `REPLITLM_INFERENCE_URL/v1/completions` with server-side `REPLITLM_INFERENCE_TOKEN`; 60-second timeout and response-size validation.
- No prompt logging, database persistence, model execution, or unauthenticated public inference.

## Required Preview secrets (not configured)

1. `OKK_CHAT_API_KEY`
2. `REPLITLM_INFERENCE_URL`
3. `REPLITLM_INFERENCE_TOKEN`

Do not paste secret values into chat or commit them. Configure only after the endpoint exists and has passed a real health/inference test. These secrets are not present in this PR.

## Zero-cost inference constraint

- Maximum spend remains USD 0.
- No dedicated paid GPU, paid model API, or paid hosted inference service may be provisioned.
- Hugging Face ZeroGPU is a shared, quota-limited Gradio runtime; it is not a guaranteed always-on FastAPI service. A reviewed adapter from the OKK `/v1/completions` contract to the Space API is still required.
- The Hugging Face Space `OKK/okk-replitlm` has not been verified as deployed or serving live completions in this task.
- Keep the gateway returning 503 until all three secrets and a reachable endpoint are configured.

## Security requirements before enabling Send

- Integrate a real OKK login/session or API-key issuance flow. Do not expose `OKK_CHAT_API_KEY` to the browser.
- Add distributed rate limiting per principal before public enablement.
- Add origin validation and bounded payloads (implemented in the Pages Function).
- Keep prompts out of logs and audit events.
- Validate upstream response shape and enforce timeouts (implemented in the Pages Function).
- Review the archived model's remote code at a pinned revision before loading with `trust_remote_code=True`.

## Next gates

1. Verify or deploy the public ZeroGPU Space under the OKK namespace without paid hardware.
2. Implement and test the Gradio-to-private-completions adapter.
3. Integrate user session/API-key issuance; no shared static key in client code.
4. Configure the three Preview secrets only after the host and auth model pass review.
5. Test authenticated request, unauthorized request, rate limits, timeout, upstream errors, and prompt non-retention.
6. Enable the Send action only when the Preview gateway is live and the zero-dollar budget is preserved.

No Production deployment, DNS change, secret configuration, database migration, or merge is part of this branch.
