export function validateChatInput(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return { ok: false, error: "Request must be a JSON object" };
  if (typeof value.prompt !== "string") return { ok: false, error: "Prompt must be text" };
  const prompt = value.prompt.trim();
  if (!prompt || prompt.length > 8000) return { ok: false, error: "Prompt must contain 1–8000 characters" };
  const maxNewTokens = value.maxNewTokens === undefined ? 128 : value.maxNewTokens;
  const temperature = value.temperature === undefined ? 0.2 : value.temperature;
  if (!Number.isInteger(maxNewTokens) || maxNewTokens < 1 || maxNewTokens > 128) return { ok: false, error: "maxNewTokens must be an integer from 1 to 128" };
  if (typeof temperature !== "number" || !Number.isFinite(temperature) || temperature < 0 || temperature > 1.2) return { ok: false, error: "temperature must be between 0 and 1.2" };
  return { ok: true, data: { prompt, maxNewTokens, temperature } };
}

export function safeChatAuditMetadata(input) {
  return { promptCharacters: typeof input?.prompt === "string" ? input.prompt.trim().length : 0, maxNewTokens: Number.isInteger(input?.maxNewTokens) ? input.maxNewTokens : null };
}
