export function countWords(value) {
  const text = value.trim();
  return text ? text.split(/\s+/u).length : 0;
}
export function replaceSelection(value, start, end, before, after = "") {
  const selected = value.slice(start, end);
  const content = selected || (after ? "text" : "");
  const next = value.slice(0, start) + before + content + after + value.slice(end);
  const selectionStart = start + before.length;
  return { value: next, selectionStart, selectionEnd: selectionStart + content.length };
}
