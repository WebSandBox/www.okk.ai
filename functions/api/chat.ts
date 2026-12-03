type ChatEnv = {
  OKK_CHAT_API_KEY?: string;
  REPLITLM_INFERENCE_URL?: string;
  REPLITLM_INFERENCE_TOKEN?: string;
};

type PagesRequestContext = { request: Request; env: ChatEnv };

type ChatInput = { prompt: string; maxNewTokens: number; temperature: number };

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
}

async function equalSecret(received: string, expected: string): Promise<boolean> {
  const encoder = new TextEncoder();
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(received)),
    crypto.subtle.digest("SHA-256", encoder.encode(expected)),
  ]);
  const left = new Uint8Array(a);
  const right = new Uint8Array(b);
  let mismatch = 0;
  for (let index = 0; index < left.length; index += 1) mismatch |= left[index] ^ right[index];
  return mismatch === 0;
}

function parseInput(value: unknown): ChatInput | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const input = value as Record<string, unknown>;
  if (typeof input.prompt !== "string") return null;
  const prompt = input.prompt.trim();
  const maxNewTokens = input.maxNewTokens === undefined ? 128 : input.maxNewTokens;
  const temperature = input.temperature === undefined ? 0.2 : input.temperature;
  if (!prompt || prompt.length > 8000) return null;
  if (!Number.isInteger(maxNewTokens) || Number(maxNewTokens) < 1 || Number(maxNewTokens) > 128) return null;
  if (typeof temperature !== "number" || !Number.isFinite(temperature) || temperature < 0 || temperature > 1.2) return null;
  return { prompt, maxNewTokens: Number(maxNewTokens), temperature };
}

export const onRequestPost = async ({ request, env }: PagesRequestContext): Promise<Response> => {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return json({ error: "Cross-origin request rejected" }, 403);

  const apiKey = env.OKK_CHAT_API_KEY;
  const inferenceUrl = env.REPLITLM_INFERENCE_URL?.replace(/\\/+$/, "");
  const inferenceToken = env.REPLITLM_INFERENCE_TOKEN;
  if (!apiKey || !inferenceUrl || !inferenceToken) return json({ error: "OKK Chat is not configured on this Preview deployment" }, 503);

  const authorization = request.headers.get("authorization") || "";
  const suppliedKey = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!suppliedKey || !(await equalSecret(suppliedKey, apiKey))) return json({ error: "Valid OKK API key required" }, 401);

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 16_384) return json({ error: "Request body too large" }, 413);
  let raw: string;
  try { raw = await request.text(); } catch { return json({ error: "Unable to read request body" }, 400); }
  if (raw.length > 16_384) return json({ error: "Request body too large" }, 413);

  let parsed: unknown;
  try { parsed = JSON.parse(raw); } catch { return json({ error: "Request body must be valid JSON" }, 400); }
  const input = parseInput(parsed);
  if (!input) return json({ error: "Invalid prompt or generation settings" }, 400);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 60_000);
  try {
    const upstream = await fetch(inferenceUrl + "/v1/completions", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer " + inferenceToken },
      body: JSON.stringify(input),
      signal: controller.signal,
      cache: "no-store",
    });
    if (!upstream.ok) {
      await upstream.body?.cancel();
      return json({ error: "ReplitLM inference service returned an error" }, 502);
    }
    const payload = await upstream.json() as { text?: unknown; model?: unknown };
    if (typeof payload?.text !== "string" || payload.text.length > 100_000) return json({ error: "Invalid inference response" }, 502);
    return json({ text: payload.text, model: typeof payload.model === "string" ? payload.model : "replit-code-v1-3b" });
  } catch {
    return json({ error: "ReplitLM inference service unavailable or timed out" }, 502);
  } finally {
    clearTimeout(timeout);
  }
};
