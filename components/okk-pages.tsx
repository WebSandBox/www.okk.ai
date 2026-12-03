"use client";

import { useState } from "react";

const areas = [
  { id: "deploy", number: "01", title: "Deployments", text: "Build and publish applications through a preview-first workflow.", meta: "BUILD & SHIP" },
  { id: "domains", number: "02", title: "Domains", text: "Organize project domains and manage the path from preview to release.", meta: "ROUTING" },
  { id: "plugins", number: "03", title: "Plugins", text: "Connect tools and extend developer workflows with integrations.", meta: "EXTENSIONS" },
  { id: "codespace", number: "04", title: "Code Space", text: "Keep repositories, source files, and development work close together.", meta: "SOURCE CONTROL" },
  { id: "api", number: "05", title: "Cloud API", text: "A consistent platform surface for automation and service integrations.", meta: "AUTOMATION" },
  { id: "docs", number: "06", title: "Documentation", text: "Find setup guides, API references, and implementation examples.", meta: "LEARN" },
];

const nav = [
  { href: "#platform", label: "Platform" },
  { href: "#projects", label: "Projects" },
  { href: "#developers", label: "Developers" },
  { href: "#docs", label: "Docs" },
];

export function OkkPages() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="okk-site">
      <header className="okk-header">
        <a className="okk-brand" href="#top" aria-label="OKK home" onClick={closeMenu}>
          <span className="okk-mark" aria-hidden="true">O</span>
          <span>OKK</span>
          <span className="brand-divider">/</span>
          <span className="brand-sub">DEVELOPER PLATFORM</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="header-link" href="#docs">Read docs <span>↗</span></a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span />
          </button>
        </div>
      </header>

      {menuOpen && <nav className="mobile-menu" aria-label="Mobile navigation">
        <div className="mobile-menu-top"><span>MENU / OKK</span><button type="button" onClick={closeMenu} aria-label="Close menu">×</button></div>
        {nav.map((item, i) => <a key={item.href} href={item.href} onClick={closeMenu}><span>{item.label}</span><small>0{i + 1} ↗</small></a>)}
        <p>Open tools. Clear workflows. Built for developers.</p>
      </nav>}

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow"><span className="live-dot" /> OPEN DEVELOPER PLATFORM <span className="eyebrow-slash">/</span> 2026</p>
            <h1>Build without<br /><span>the busywork.</span></h1>
            <p className="hero-description">One open platform for your projects, deployments, domains, plugins, and developer workflows. Build, connect, and ship with OKK.</p>
            <div className="hero-actions">
              <a className="button-primary" href="#platform">Explore the platform <span>↗</span></a>
              <a className="button-secondary" href="#docs">Read the documentation</a>
            </div>
            <div className="hero-footnote"><span>01 — OPEN INFRASTRUCTURE</span><span>DESIGNED FOR BUILDERS</span></div>
          </div>
          <div className="hero-visual" aria-label="OKK platform architecture illustration">
            <div className="visual-top"><span>OKK / SYSTEM MAP</span><span>FIG. 001</span></div>
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
            <div className="orbit-core"><span className="core-mark">O</span><small>OKK CORE</small></div>
            <span className="orbit-node node-a">PROJECTS</span><span className="orbit-node node-b">DEPLOY</span><span className="orbit-node node-c">PLUGINS</span><span className="orbit-node node-d">API</span>
            <div className="visual-bottom"><span>CONNECTED WORKFLOWS</span><span>● READY TO EXPLORE</span></div>
          </div>
        </section>

        <section className="signal-strip" aria-label="Platform principles">
          <span>OPEN BY DESIGN</span><i>✳</i><span>PREVIEW FIRST</span><i>✳</i><span>MODULAR TOOLS</span><i>✳</i><span>DEVELOPER FOCUSED</span>
        </section>

        <section className="section-block" id="platform">
          <div className="section-heading">
            <div><p className="eyebrow">01 / PLATFORM</p><h2>Everything you need<br />to move from idea to <em>release.</em></h2></div>
            <p className="section-intro">A connected set of building blocks for modern software teams. Start with one workflow and expand as your project grows.</p>
          </div>
          <div className="area-grid">
            {areas.map((area) => <a className="area-card" href={area.id === "docs" ? "#docs" : area.id === "plugins" ? "/skills/" : "#projects"} key={area.id}>
              <div className="area-card-top"><span>{area.number} / {area.meta}</span><span className="card-arrow">↗</span></div>
              <div className="area-glyph" aria-hidden="true">{area.number === "01" ? "↗" : area.number === "02" ? "⌘" : area.number === "03" ? "◇" : area.number === "04" ? "{ }" : area.number === "05" ? "⌁" : "≡"}</div>
              <h3>{area.title}</h3><p>{area.text}</p>
              <div className="area-card-bottom"><span>EXPLORE AREA</span><span>→</span></div>
            </a>)}
          </div>
        </section>

        <section className="feature-section" id="projects">
          <div className="feature-copy"><p className="eyebrow">02 / PROJECT WORKFLOW</p><h2>From repository<br />to <em>preview.</em></h2><p>Keep changes reviewable. Work on a branch, validate the build, and inspect a preview before anything reaches production.</p>
            <ul className="feature-list"><li><span>01</span> Connect a source repository</li><li><span>02</span> Build and validate changes</li><li><span>03</span> Review a shareable preview</li><li><span>04</span> Release only when approved</li></ul>
            <a className="text-link" href="#docs">Explore the workflow <span>↗</span></a>
          </div>
          <div className="workflow-panel">
            <div className="panel-title"><span>DEPLOYMENT / PREVIEW</span><span className="panel-status"><i /> STAGING FLOW</span></div>
            <div className="repo-line"><span className="repo-icon">⌘</span><div><strong>your-project</strong><small>Branch · feature/update-ui</small></div><span className="repo-branch">↗</span></div>
            <div className="pipeline">
              <div className="pipeline-step done"><span>✓</span><div><strong>Source connected</strong><small>Repository and branch selected</small></div><b>DONE</b></div>
              <div className="pipeline-step done"><span>✓</span><div><strong>Build validation</strong><small>Typecheck · tests · static build</small></div><b>PASS</b></div>
              <div className="pipeline-step active"><span>03</span><div><strong>Preview review</strong><small>Inspect changes before release</small></div><b>PREVIEW</b></div>
              <div className="pipeline-step pending"><span>04</span><div><strong>Production release</strong><small>Requires explicit approval</small></div><b>LOCKED</b></div>
            </div>
            <div className="panel-foot"><span>SAFE BY DEFAULT</span><span>PRODUCTION IS NOT AUTOMATIC</span></div>
          </div>
        </section>

        <section className="developer-section" id="developers">
          <div className="section-heading">
            <div><p className="eyebrow">03 / FOR DEVELOPERS</p><h2>Tools that fit<br />your <em>workflow.</em></h2></div>
            <p className="section-intro">Use the interface when you need visibility. Use APIs and integrations when you need automation.</p>
          </div>
          <div className="developer-grid">
            <article className="developer-card code-card"><div className="code-head"><span>QUICK START / CLI</span><span>⌘ COPY</span></div><pre><code><span className="code-muted"># Start with an OKK project</span>{"\n"}okk init my-project{"\n"}cd my-project{"\n"}{"\n"}<span className="code-muted"># Validate your changes</span>{"\n"}npm install{"\n"}npm run build</code></pre><div className="code-foot"><span>TERMINAL</span><span>EXAMPLE WORKFLOW</span></div></article>
            <article className="developer-card"><span className="developer-index">A / EXTEND</span><div className="developer-symbol">◇</div><h3>Plugin ecosystem</h3><p>Connect the tools your team already uses and extend the platform with focused integrations.</p><a href="/skills/">Explore the Skills Registry ↗</a></article>
            <article className="developer-card"><span className="developer-index">B / AUTOMATE</span><div className="developer-symbol">⌁</div><h3>API-first workflows</h3><p>Build repeatable workflows around projects, deployments, and connected services.</p><a href="/chat/">Open AI Chat ↗</a></article>
          </div>
        </section>

        <section className="docs-section" id="docs">
          <div className="docs-banner">
            <div><p className="eyebrow">04 / DOCUMENTATION</p><h2>Make your next<br />move with <em>clarity.</em></h2><p>Start with the fundamentals, explore platform guides, and find the references you need to build with OKK.</p></div>
            <div className="docs-actions"><a className="button-primary" href="https://github.com/WebSandBox/www.okk.ai">Explore the repository <span>↗</span></a><a className="button-secondary" href="https://github.com/WebSandBox/www.okk.ai/pulls">View open changes</a></div>
          </div>
          <div className="docs-links"><a href="https://github.com/WebSandBox/www.okk.ai"><span>01</span><strong>Source repository</strong><small>CODE & CONTRIBUTIONS ↗</small></a><a href="https://github.com/WebSandBox/www.okk.ai/issues"><span>02</span><strong>Issues & discussions</strong><small>TRACK WORK ↗</small></a><a href="https://github.com/WebSandBox/www.okk.ai/pulls"><span>03</span><strong>Pull requests</strong><small>REVIEW CHANGES ↗</small></a></div>
        </section>
      </main>

      <footer className="okk-footer"><a className="okk-brand" href="#top"><span className="okk-mark">O</span><span>OKK</span></a><span>OPEN DEVELOPER PLATFORM</span><span>BUILD / CONNECT / SHIP</span><a href="#top">BACK TO TOP ↑</a></footer>
    </div>
  );
}
