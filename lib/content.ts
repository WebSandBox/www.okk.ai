import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const homePath = path.join(process.cwd(), "content/site/home.md");
export function getHomeContent() {
  const parsed = matter(fs.readFileSync(homePath, "utf8"));
  return {
    metadata: {
      title: String(parsed.data.title ?? "OKK"),
      description: String(parsed.data.description ?? "Markdown workspace"),
      eyebrow: String(parsed.data.eyebrow ?? "CONTENT WORKSPACE"),
    },
    markdown: parsed.content.trim(),
  };
}
