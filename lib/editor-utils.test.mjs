import test from "node:test";
import assert from "node:assert/strict";
import { countWords, replaceSelection } from "./editor-utils.mjs";
test("word count handles empty and multiline input", () => {
  assert.equal(countWords(""), 0);
  assert.equal(countWords("  \n "), 0);
  assert.equal(countWords("one two\nthree"), 3);
});
test("selection wrapping preserves surrounding text", () => {
  assert.deepEqual(replaceSelection("say hello!", 4, 9, "**", "**"), { value: "say **hello**!", selectionStart: 6, selectionEnd: 11 });
});
test("empty link selection receives placeholder text", () => {
  assert.deepEqual(replaceSelection("abc", 1, 1, "[", "](https://)"), { value: "a[text](https://)bc", selectionStart: 2, selectionEnd: 6 });
});
test("prefix insertion does not add placeholder", () => {
  assert.equal(replaceSelection("abc", 1, 1, "## ").value, "a## bc");
});
