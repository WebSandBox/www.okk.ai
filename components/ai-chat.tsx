"use client";

import { useState } from "react";

const starters = ["Explain this function and suggest edge cases", "Review a TypeScript API handler for security", "Complete a Python function from this prefix"];

export function AIChatWorkspace() {
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);

  async function copyDraft() {
    if (!draft.trim()) return;
    try { await navigator.clipboard.writeText(draft); setCopied(true); } catch { setCopied(false); }
  }

  return <main className="chat-shell">
    <header className="chat-top"><a href="/" className="chat-brand"><span className="chat-mark">O</span> OKK <i>/</i> AI CHAT</a><span className="chat-preview-status"><b/> PREVIEW · GATEWAY LOCKED</span></header>
    <section className="chat-main">
      <div className="chat-eyebrow">OKK / DEVELOPER ASSISTANT / 01</div>
      <h1>Build with<br/><em>better context.</em></h1>
      <p className="chat-lead">A focused coding assistant workspace. The first model adapter is planned around ReplitLM code-v1-3b, with inference kept behind a private server-side gateway.</p>
      <div className="chat-system-card"><div className="chat-system-head"><span>CONNECTION STATUS</span><span className="chat-offline">● NOT CONNECTED</span></div><strong>Inference endpoint is not configured.</strong><p>This Preview contains the chat interface and a protected Cloudflare Pages gateway contract. It does not send prompts to a model until the zero-cost inference host and Preview-only credentials are configured.</p><div className="chat-system-meta"><span>MODEL / REPLIT CODE-V1-3B</span><span>BUDGET / USD 0</span><span>EXECUTION / SERVER-SIDE ONLY</span></div></div>
      <div className="chat-starters"><div className="chat-section-label">START WITH A TASK</div>{starters.map((item,index)=><button key={item} type="button" onClick={()=>setDraft(item)}><span>0{index+1}</span>{item}<b>↗</b></button>)}</div>
      <div className="chat-composer"><label htmlFor="chat-draft">MESSAGE DRAFT</label><textarea id="chat-draft" rows={4} maxLength={8000} value={draft} onChange={event=>setDraft(event.target.value)} placeholder="Describe the code or engineering problem you want to work on..."/><div className="chat-composer-foot"><span>{draft.length}/8000 · LOCAL DRAFT ONLY</span><div><button type="button" onClick={copyDraft} disabled={!draft.trim()}>{copied?"COPIED":"COPY DRAFT"}</button><button type="button" disabled title="Available after inference and session credentials are configured">SEND ↗</button></div></div></div>
      <p className="chat-privacy-note">No prompt is transmitted or stored in this Preview. Do not paste credentials or private source code into public AI services.</p>
    </section>
    <footer className="chat-footer"><span>OKK AI CHAT / PREVIEW</span><a href="/skills/">SKILLS REGISTRY ↗</a><a href="https://github.com/WebSandBox/www.okk.ai/pull/8">INTEGRATION PR ↗</a></footer>
  </main>;
}
