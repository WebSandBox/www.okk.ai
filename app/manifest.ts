import type { MetadataRoute } from "next";

export const dynamic = "force-static";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "OKK — Markdown Workspace", short_name: "OKK",
    description: "A focused workspace for writing, previewing, and exporting Markdown.",
    start_url: "./", display: "standalone", background_color: "#050505", theme_color: "#050505",
    icons: [
      { src: "./icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "./icon-light-32x32.png", sizes: "32x32", type: "image/png" }
    ]
  };
}
