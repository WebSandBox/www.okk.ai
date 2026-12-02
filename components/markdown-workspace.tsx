"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { marked } from "marked";
import { countWords, replaceSelection } from "@/lib/editor-utils.mjs";
type Props = { metadata: { title: string; description: string; eyebrow: string }; initialMarkdown: string };
const STORAGE_KEY = "okk:markdown-draft:v1";
marked.setOptions({ gfm: true, breaks: false });

export function MarkdownWorkspace({ metadata, initialMarkdown }: Props) {
  const [markdown, setMarkdown] = useState(initialMarkdown);
  const [mobileTab, setMobileTab] = useState<"write" | "preview">("write");
  const [storageReady, setStorageReady] = useState(false);
  const [saveState, setSaveState] = useState("Loading draft");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const html = useMemo(() => DOMPurify.sanitize(marked.parse(markdown) as string, { USE_PROFILES: { html: true } }), [markdown]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved !== null) setMarkdown(saved);
      setSaveState(saved === null ? "Draft ready" : "Draft restored");
    } catch { setSaveState("Session only"); }
    finally { setStorageReady(true); }
  }, []);
  useEffect(() => {
    if (!storageReady) return;
    try { window.localStorage.setItem(STORAGE_KEY, markdown); setSaveState("Saved on this device"); }
    catch { setSaveState("Session only"); }
  }, [markdown, storageReady]);

  function insert(before: string, after = "") {
    const area = textareaRef.current;
    if (!area) return;
    const edit = replaceSelection(markdown, area.selectionStart, area.selectionEnd, before, after);
    setMarkdown(edit.value);
    requestAnimationFrame(() => { area.focus(); area.setSelectionRange(edit.selectionStart, edit.selectionEnd); });
  }
  function handleEditorKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (!(event.metaKey || event.ctrlKey) || event.altKey) return;
    const shortcut = ({ b: ["**", "**"], i: ["*", "*"], k: ["[", "](https://)"] } as Record<string, [string, string]>)[event.key.toLowerCase()];
    if (!shortcut) return;
    event.preventDefault(); insert(shortcut[0], shortcut[1]);
  }
  function download() {
    const url = URL.createObjectURL(new Blob([markdown], { type: "text/markdown;charset=utf-8" }));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = "okk-document.md";
    document.body.appendChild(anchor); anchor.click(); anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <main className="shell">
    <header className="topbar">
      <a className="brand" href="./" aria-label="OKK home"><span className="brand-mark">O</span></a>
      <div className="topbar-meta"><span className="status-dot" /> LOCAL DOCUMENT <span className="topbar-divider">/</span> MARKDOWN</div>
      <div className="topbar-actions"><span className="save-status" role="status" aria-live="polite">{saveState}</span><button className="export-button" type="button" onClick={download}>↓ <span>Export .md</span></button></div>
    </header>
    <section className="intro"><p className="eyebrow">{metadata.eyebrow}</p><h1>{metadata.title}</h1><p className="description">{metadata.description}</p></section>
    <section className="workspace" aria-label="Markdown editor and preview">
      <div className="workspace-toolbar">
        <div className="pane-labels"><span>01 / SOURCE</span><span>02 / RENDERED OUTPUT</span></div>
        <div className="mobile-tabs" role="group" aria-label="Workspace view">
          <button type="button" className={mobileTab === "write" ? "active" : ""} aria-pressed={mobileTab === "write"} onClick={() => setMobileTab("write")}>Write</button>
          <button type="button" className={mobileTab === "preview" ? "active" : ""} aria-pressed={mobileTab === "preview"} onClick={() => setMobileTab("preview")}>Preview</button>
        </div>
        <div className="format-tools" role="toolbar" aria-label="Markdown formatting">
          <button type="button" onClick={() => insert("**", "**")} aria-label="Bold">B</button>
          <button type="button" onClick={() => insert("*", "*")} aria-label="Italic"><i>I</i></button>
          <button type="button" onClick={() => insert("\n## ")} aria-label="Heading">H</button>
          <button type="button" onClick={() => insert("\n- ")} aria-label="List">≡</button>
          <button type="button" onClick={() => insert("\n~~~\n", "\n~~~")} aria-label="Code block">&lt;/&gt;</button>
          <button type="button" onClick={() => insert("[", "](https://)")} aria-label="Link">↗</button>
        </div>
      </div>
      <div className="panes">
        <div className={"editor-pane " + (mobileTab === "preview" ? "mobile-hidden" : "")}>
          <div className="pane-heading"><span>home.md</span><span>UTF-8 · MARKDOWN</span></div>
          <textarea ref={textareaRef} id="markdown-input" spellCheck={false} value={markdown} onChange={e => setMarkdown(e.target.value)} onKeyDown={handleEditorKeyDown} aria-label="Markdown source" autoCapitalize="off" autoCorrect="off" />
          <div className="pane-footer"><span>{markdown.length} CHARACTERS</span><span>{countWords(markdown)} WORDS</span></div>
        </div>
        <div className={"preview-pane " + (mobileTab === "write" ? "mobile-hidden" : "")}>
          <div className="pane-heading"><span>PREVIEW</span><span><span className="status-dot" /> LIVE</span></div>
          <article className="markdown-output" dangerouslySetInnerHTML={{ __html: html }} />
          <div className="pane-footer"><span>LIVE RENDER</span><span>HTML SANITIZED</span></div>
        </div>
      </div>
    </section>
    <footer className="site-footer"><span>OKK / CONTENT TOOLS</span><span>MARKDOWN IN · STATIC OUTPUT OUT</span></footer>
  </main>;
}
