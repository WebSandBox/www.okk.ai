import { getHomeContent } from "@/lib/content";
import { MarkdownWorkspace } from "@/components/markdown-workspace";
export default function HomePage() {
  const { metadata, markdown } = getHomeContent();
  return <MarkdownWorkspace metadata={metadata} initialMarkdown={markdown} />;
}
