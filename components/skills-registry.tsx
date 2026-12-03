"use client";

import { useMemo, useState } from "react";
import { skillsRegistry, type RegistryCategory, type RegistryStatus } from "@/lib/skills-registry-data";

const categories: { id: "all" | RegistryCategory; label: string }[] = [
  { id: "all", label: "All" }, { id: "registry", label: "Registry" }, { id: "chat", label: "Chat" },
  { id: "agent", label: "Agents" }, { id: "workflow", label: "Workflow" },
  { id: "developer-tools", label: "Developer tools" }, { id: "platform", label: "Platform" }, { id: "xr", label: "XR" },
];
const statusLabel: Record<RegistryStatus, string> = { reference: "REFERENCE", planned: "PLANNED", prototype: "PROTOTYPE", integrated: "INTEGRATED" };

export function SkillsRegistry() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | RegistryCategory>("all");
  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return skillsRegistry.filter((entry) => {
      const matchesCategory = category === "all" || entry.category === category;
      const haystack = [entry.name, entry.description, entry.repository, entry.license, entry.runtime].join(" ").toLocaleLowerCase();
      return matchesCategory && (!needle || haystack.includes(needle));
    });
  }, [query, category]);

  return <main className="registry-shell">
    <header className="registry-header">
      <div><p className="registry-kicker">OKK / DEVELOPER PLATFORM / REGISTRY</p><h1>Skills <span>Registry.</span></h1><p className="registry-intro">A reviewed catalog of upstream tools and reusable engineering patterns. Discover first; validate trust and runtime compatibility before integration.</p></div>
      <div className="registry-count"><strong>{skillsRegistry.length.toString().padStart(2, "0")}</strong><span>REVIEWED SOURCES</span></div>
    </header>
    <section className="registry-controls" aria-label="Registry filters">
      <label className="registry-search"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, runtime, license..." aria-label="Search registry" /><kbd>/</kbd></label>
      <div className="registry-categories" aria-label="Filter by category">{categories.map((item) => <button type="button" key={item.id} aria-pressed={category === item.id} className={category === item.id ? "selected" : ""} onClick={() => setCategory(item.id)}>{item.label}</button>)}</div>
    </section>
    <div className="registry-resultline"><span>{filtered.length} RESULTS</span><span>CATALOG ONLY · NO CODE EXECUTION</span></div>
    <section className="registry-list" aria-live="polite">{filtered.map((entry, index) => <article className="registry-item" key={entry.id}>
      <div className="registry-item-index">{String(index + 1).padStart(2, "0")}</div>
      <div className="registry-item-main"><div className="registry-item-title"><h2>{entry.name}</h2><span className={"registry-status status-" + entry.status}>{statusLabel[entry.status]}</span></div><p>{entry.description}</p><small>{entry.integrationNote}</small><div className="registry-meta"><span>{entry.license}</span><span>{entry.runtime}</span><span>{entry.category.toUpperCase()}</span></div></div>
      <a className="registry-source" href={entry.repository} target="_blank" rel="noreferrer">SOURCE <span>↗</span></a>
    </article>)}{filtered.length === 0 && <div className="registry-empty">No reviewed sources match this filter.</div>}</section>
    <footer className="registry-foot"><span>OKK REGISTRY / INITIAL CATALOG</span><span>INTEGRATION STATUS IS REVIEW METADATA, NOT INSTALL STATE</span></footer>
  </main>;
}
