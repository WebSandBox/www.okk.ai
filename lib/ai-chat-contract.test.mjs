import test from "node:test";
import assert from "node:assert/strict";
import { validateChatInput, safeChatAuditMetadata } from "./ai-chat-contract.mjs";

test("validates and normalizes a completion request", () => {
  assert.deepEqual(validateChatInput({ prompt: "  print(1)  " }), { ok: true, data: { prompt: "print(1)", maxNewTokens: 128, temperature: 0.2 } });
});

test("rejects empty, oversized, and non-text prompts", () => {
  assert.equal(validateChatInput({ prompt: "  " }).ok, false);
  assert.equal(validateChatInput({ prompt: "x".repeat(8001) }).ok, false);
  assert.equal(validateChatInput({ prompt: 123 }).ok, false);
});

test("enforces generation bounds", () => {
  assert.equal(validateChatInput({ prompt: "hello", maxNewTokens: 129 }).ok, false);
  assert.equal(validateChatInput({ prompt: "hello", maxNewTokens: 0 }).ok, false);
  assert.equal(validateChatInput({ prompt: "hello", temperature: 1.3 }).ok, false);
});

test("audit metadata never contains prompt content", () => {
  assert.deepEqual(safeChatAuditMetadata({ prompt: "private source code", maxNewTokens: 64 }), { promptCharacters: 18, maxNewTokens: 64 });
  assert.equal(JSON.stringify(safeChatAuditMetadata({ prompt: "TOP_SECRET" })).includes("TOP_SECRET"), false);
});
