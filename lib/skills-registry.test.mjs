import test from "node:test";
import assert from "node:assert/strict";
import { normalizeSkillQuery, searchRegistry, validateRegistryEntry } from "./skills-registry.mjs";

const entries = [
  { id: "skills-cli", name: "Skills CLI", description: "Node-based skill installer", repository: "https://github.com/vercel-labs/skills", license: "MIT", runtime: "Node.js", status: "reference", category: "registry" },
  { id: "chat-gateway", name: "AI Chat Gateway", description: "Streaming chat patterns", repository: "https://github.com/zskbot/ai-chatbot-gateway", license: "Apache-2.0", runtime: "Next.js / Node.js", status: "planned", category: "chat" },
];

test("normalizes user search input", () => {
  assert.equal(normalizeSkillQuery("  SKILLS  "), "skills");
});

test("searches registry metadata without changing source records", () => {
  assert.deepEqual(searchRegistry(entries, "installer").map((entry) => entry.id), ["skills-cli"]);
  assert.deepEqual(searchRegistry(entries, "", "chat").map((entry) => entry.id), ["chat-gateway"]);
});

test("accepts reviewed licenses and canonical repository URLs", () => {
  assert.deepEqual(validateRegistryEntry(entries[0]), { valid: true, reason: null });
});

test("rejects non-canonical URLs, unsupported licenses, and invalid IDs", () => {
  assert.equal(validateRegistryEntry({ ...entries[0], repository: "javascript:alert(1)" }).valid, false);
  assert.equal(validateRegistryEntry({ ...entries[0], license: "UNLICENSED" }).valid, false);
  assert.equal(validateRegistryEntry({ ...entries[0], id: "../bad" }).valid, false);
});
