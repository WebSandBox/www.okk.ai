"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import styles from "./autobot-studio.module.css";

type Tab = "code" | "preview";
type Notice = { id: number; message: string };

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  const paths: Record<string, ReactNode> = {
    panel: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16" /></>,
    x: <><path d="m18 6-12 12M6 6l12 12" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    chevron: <><path d="m9 18 6-6-6-6" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z" /></>,
    share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.7 10.7 6.6-4.4m-6.6 7 6.6 4.4" /></>,
    paperclip: <><path d="m21 11.5-8.8 8.8a5 5 0 0 1-7.1-7.1l9.2-9.1a3.5 3.5 0 0 1 5 5l-9.2 9.1a2 2 0 0 1-2.8-2.8l8.5-8.5" /></>,
    arrow: <><path d="M12 19V5m-7 7 7-7 7 7" /></>,
    layout: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></>,
    database: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>,
    palette: <><path d="M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.4-3.4 1.8 1.8 0 0 1 1.3-3.1H18a3 3 0 0 0 3-3A9 9 0 0 0 12 3Z" /><path d="M7.5 10h.01M11 7h.01M15.5 8.5h.01" /></>,
    git: <><circle cx="6" cy="6" r="2" /><circle cx="18" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 6h8M18 8v8M6 8v4a6 6 0 0 0 6 6h4" /></>,
    loader: <><path d="M12 2v4m0 12v4M4.9 4.9l2.8 2.8m8.6 8.6 2.8 2.8M2 12h4m12 0h4M4.9 19.1l2.8-2.8m8.6-8.6 2.8-2.8" /></>,
    cpu: <><rect x="5" y="5" width="14" height="14" rx="2" /><path d="M9 9h6v6H9zM9 1v4m6-4v4M9 19v4m6-4v4M1 9h4m-4 6h4m14-6h4m-4 6h4" /></>,
    template: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8m-8 4h8" /></>,
    check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></>,
    ghost: <><path d="M9 10h.01M15 10h.01M8 16s1.5-2 4-2 4 2 4 2M12 2a8 8 0 0 0-8 8v11l4-2 4 2 4-2 4 2V10a8 8 0 0 0-8-8Z" /></>,
  };
  return <svg {...common}>{paths[name] ?? <circle cx="12" cy="12" r="8" />}</svg>;
}

const logo = <svg viewBox="0 0 100 100" aria-hidden="true"><rect x="15" y="25" width="60" height="9" rx="3" fill="currentColor" /><rect x="15" y="45" width="45" height="9" rx="3" fill="currentColor" /><rect x="15" y="65" width="60" height="9" rx="3" fill="currentColor" /><circle cx="75" cy="48" r="8" fill="#4F8CFF" /></svg>;

const quickActions = [
  { label: "AI Startup Landing", prompt: "Build an AI Startup Landing page", icon: "layout" },
  { label: "Dev Platform", prompt: "Create a developer platform dashboard", icon: "database" },
  { label: "Portfolio", prompt: "Design a minimal developer portfolio", icon: "palette" },
  { label: "CI/CD Pipeline", prompt: "Setup a CI/CD Pipeline visualizer", icon: "git" },
];

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);
}

export function AutobotStudio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [notice, setNotice] = useState<Notice | null>(null);
  const [messages, setMessages] = useState<string[]>([]);
  const [thinking, setThinking] = useState(false);
  const [tab, setTab] = useState<Tab>("code");
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [generated, setGenerated] = useState("");
  const [modelOpen, setModelOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const noticeRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const previewDocument = useMemo(() => generated, [generated]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", onKey); };
  }, [menuOpen]);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (noticeRef.current) clearTimeout(noticeRef.current);
  }, []);

  function showToast(message: string) {
    setNotice({ id: Date.now(), message });
    if (noticeRef.current) clearTimeout(noticeRef.current);
    noticeRef.current = setTimeout(() => setNotice(null), 2200);
  }

  function createDocument(task: string) {
    const safeTask = escapeHtml(task);
    return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Workspace preview</title>
  <style>
    * { box-sizing: border-box; }
    body { min-height: 100vh; margin: 0; display: grid; place-items: center; padding: 24px; background: #fafafa; color: #171717; font: 15px system-ui, sans-serif; }
    .card { width: min(100%, 520px); padding: 36px; background: white; border: 1px solid #eaeaea; border-radius: 16px; box-shadow: 0 8px 32px #0000000a; }
    h1 { margin: 0 0 12px; font-size: 26px; letter-spacing: -.04em; }
    p { margin: 0; color: #666; line-height: 1.6; overflow-wrap: anywhere; }
    .tag { display: inline-block; margin-bottom: 22px; color: #3976e8; font: 11px ui-monospace, monospace; letter-spacing: .1em; text-transform: uppercase; }
  </style>
</head>
<body>
  <main class="card">
    <span class="tag">AUTOBOT / PREVIEW</span>
    <h1>Workspace ready</h1>
    <p>Task: <strong>${safeTask}</strong></p>
  </main>
</body>
</html>`;
  }

  async function startBuild(value = prompt) {
    const task = value.trim();
    if (!task || thinking) return;
    setPrompt("");
    inputRef.current?.blur();
    setMessages((current) => [...current, task]);
    setThinking(true);
    setTab("code");
    const doc = createDocument(task);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setGenerated(doc);
      setThinking(false);
      setWorkspaceOpen(true);
    }, 1500);
  }

  function backToHome() {
    setWorkspaceOpen(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    setThinking(false);
  }

  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Share link copied");
    } catch { showToast("Clipboard unavailable in this browser"); }
  }

  return <div className={styles.shell}>
    <div className={styles.toast} role="status" aria-live="polite" data-visible={Boolean(notice)}>{notice?.message ?? ""}</div>
    {menuOpen && <button className={styles.overlay} aria-label="Close navigation menu" onClick={() => setMenuOpen(false)} />}
    <aside className={styles.sidebar} data-open={menuOpen} aria-label="Main navigation">
      <div className={styles.sidebarHead}><div className={styles.sidebarBrand}><span className={styles.logo}>{logo}</span><strong>AUTOBOT MENU</strong></div><button className={styles.iconButton} onClick={() => setMenuOpen(false)} aria-label="Close menu"><Icon name="x" size={16} /></button></div>
      <nav className={styles.sidebarNav}>
        <button className={styles.newApp} onClick={() => { setMessages([]); setGenerated(""); setWorkspaceOpen(false); setThinking(false); setMenuOpen(false); setPrompt(""); inputRef.current?.focus(); }}><Icon name="plus" size={16} /> New App</button>
        <button className={styles.historyLabel} onClick={() => showToast("History module selected")}><span>Recent History</span><span>⌄</span></button>
        <div className={styles.emptyHistory}><Icon name="ghost" size={24} /><span>Empty history</span></div>
      </nav>
    </aside>

    <header className={styles.header}>
      <div className={styles.headerLeft}><button className={styles.iconButton} onClick={() => setMenuOpen(true)} aria-label="Open navigation menu"><Icon name="panel" size={20} /></button><div className={styles.brand}><span className={styles.logo}>{logo}</span><strong>AUTOBOT</strong></div></div>
      <div className={styles.headerActions}><button className={styles.iconButton} onClick={() => showToast("Settings opened")} aria-label="Settings"><Icon name="settings" size={16} /></button><button className={styles.iconButton} onClick={share} aria-label="Share"><Icon name="share" size={16} /></button><button className={styles.avatar} onClick={() => showToast("Profile clicked")} aria-label="Profile">EI</button></div>
    </header>

    <main className={styles.home}>
      <div className={styles.chatHistory} data-visible={messages.length > 0}>
        {messages.map((message, index) => <div className={styles.messageGroup} key={index}><div className={styles.userMessage}>{message}</div></div>)}
        {thinking && <div className={styles.thinking}><div className={styles.thinkingLabel}><span className={styles.spinner} /> THINKING</div><p>Preparing a local HTML preview for your request…</p><div className={styles.thinkingSteps}><span><Icon name="cpu" size={14} /> Parse request</span><span><Icon name="template" size={14} /> Compose layout</span><span><Icon name="file" size={14} /> Prepare preview</span></div></div>}
      </div>
      {messages.length === 0 && <section className={styles.hero} aria-label="AUTOBOT"><div className={styles.heroMark}>{logo}</div><h1>AUTOBOT</h1></section>}
      <section className={styles.composer} aria-label="Prompt composer">
        <div className={styles.inputShell}><button className={styles.attachButton} onClick={() => showToast("Upload feature coming soon")} aria-label="Attach file"><Icon name="paperclip" size={16} /></button><input ref={inputRef} value={prompt} onChange={(event) => setPrompt(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") void startBuild(); }} placeholder="Message AUTOBOT..." aria-label="Message AUTOBOT" /><div className={styles.composerActions}><div className={styles.modelWrap}><button className={styles.modelButton} onClick={() => setModelOpen((open) => !open)} aria-expanded={modelOpen}>PRO <span>⌄</span></button>{modelOpen && <div className={styles.modelMenu}><button onClick={() => { setModelOpen(false); showToast("Pro model selected"); }}>Pro · Demo</button><button onClick={() => { setModelOpen(false); showToast("Model selection is a UI demo"); }}>Model info</button></div>}</div><button className={styles.sendButton} onClick={() => void startBuild()} disabled={!prompt.trim() || thinking} aria-label="Generate preview"><Icon name="arrow" size={17} /></button></div></div>
        {messages.length === 0 && <div className={styles.quickActions}>{quickActions.map((action) => <button key={action.label} onClick={() => void startBuild(action.prompt)}><Icon name={action.icon} size={15} /><span>{action.label}</span></button>)}</div>}
        <p className={styles.disclaimer}>DEMO WORKSPACE · NO AI REQUESTS OR REMOTE CODE EXECUTION</p>
      </section>
    </main>

    <section className={styles.workspace} data-open={workspaceOpen} aria-label="Generated workspace">
      <div className={styles.workspaceHeader}><button className={styles.backButton} onClick={backToHome} aria-label="Back to home">‹</button><div className={styles.tabs}><button data-active={tab === "code"} onClick={() => setTab("code")}>CODE</button><button data-active={tab === "preview"} onClick={() => setTab("preview")}>PREVIEW</button></div><span className={styles.workspaceStatus}>LOCAL PREVIEW</span></div>
      {tab === "code" ? <pre className={styles.codeArea}><code>{generated}</code></pre> : <iframe className={styles.previewArea} title="Generated HTML preview" sandbox="" srcDoc={previewDocument} />}
    </section>
  </div>;
}
