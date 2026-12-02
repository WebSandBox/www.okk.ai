import test from "node:test";
import assert from "node:assert/strict";
import DOMPurify from "isomorphic-dompurify";

test("sanitization removes script elements and executable attributes", () => {
  const dirty = '<a href="javascript:alert(1)" onclick="alert(1)">open</a><script>alert(1)</script>';
  const clean = DOMPurify.sanitize(dirty, { USE_PROFILES: { html: true } });
  assert.doesNotMatch(clean, /<script|javascript:|onclick/i);
  assert.match(clean, /open/);
});
