export type RegistryStatus = "reference" | "planned" | "prototype" | "integrated";
export type RegistryCategory = "registry" | "chat" | "agent" | "workflow" | "developer-tools" | "xr" | "platform";

export type RegistryEntry = {
  id: string;
  name: string;
  description: string;
  repository: string;
  license: "MIT" | "Apache-2.0";
  runtime: string;
  category: RegistryCategory;
  status: RegistryStatus;
  integrationNote: string;
};

// Reviewed upstream references only. These records do not represent installed or executable skills.
export const skillsRegistry: RegistryEntry[] = [
  { id: "skills-cli", name: "Skills CLI", description: "Skill discovery, source validation, sanitization, version pinning, and installation pipeline patterns.", repository: "https://github.com/vercel-labs/skills", license: "MIT", runtime: "Node.js 22+", category: "registry", status: "planned", integrationNote: "Adapt catalog and validation contracts; the upstream CLI depends on Node filesystem and process APIs." },
  { id: "ai-chat-gateway", name: "AI Chat Gateway", description: "Streaming chat interface, session ownership checks, and resumable message patterns.", repository: "https://github.com/zskbot/ai-chatbot-gateway", license: "Apache-2.0", runtime: "Next.js / Node.js", category: "chat", status: "planned", integrationNote: "Reference for the next AI Chat phase; do not import its full database, Redis, or Vercel-coupled app." },
  { id: "personal-agent-template", name: "Personal Agent Template", description: "Principal-scoped threads, memory boundaries, and tool registry patterns.", repository: "https://github.com/zskbot/personal-agent-template", license: "MIT", runtime: "Nuxt / Node.js", category: "agent", status: "reference", integrationNote: "Architecture reference only; the Nuxt and Better Auth stack is not an OKK dependency." },
  { id: "ocodejs-workflow", name: "OCodeJS Workflow", description: "Durable execution, retries, replay, and event-log concepts.", repository: "https://github.com/OCodejs/workflow", license: "Apache-2.0", runtime: "Node.js 24+", category: "workflow", status: "reference", integrationNote: "Requires a separate runtime compatibility proof before any Worker integration." },
  { id: "git-credential-oauth", name: "Git Credential OAuth", description: "Browserless Git credential helper for developer machines.", repository: "https://github.com/hickford/git-credential-oauth", license: "Apache-2.0", runtime: "Go 1.23+", category: "developer-tools", status: "reference", integrationNote: "Optional local helper only; not a web authentication provider." },
  { id: "iwsdk-v0-template", name: "IWSDK v0 Template", description: "Three.js and WebXR spatial application starter.", repository: "https://github.com/vercel-labs/iwsdk-v0-template", license: "Apache-2.0", runtime: "Browser / WebXR", category: "xr", status: "reference", integrationNote: "Optional isolated XR extension, not part of the platform core." },
  { id: "ai-sdk-test-clone", name: "AI SDK Test Clone", description: "Provider API patterns, test coverage, and integration examples.", repository: "https://github.com/zskbot/ai-test-clone", license: "Apache-2.0", runtime: "Node.js / pnpm", category: "chat", status: "reference", integrationNote: "Reference only; upstream framework and package versions are not a direct dependency target." },
  { id: "vercel-cli-reference", name: "Vercel CLI Reference", description: "CLI command UX, deployment workflows, and AI Gateway API patterns.", repository: "https://github.com/zskbot/vercel", license: "Apache-2.0", runtime: "Node.js", category: "platform", status: "reference", integrationNote: "This is CLI and infrastructure source, not the vercel.com frontend." },
];
