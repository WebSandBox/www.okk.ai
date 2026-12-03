import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OKK — Markdown Workspace",
  description: "A focused workspace for writing, previewing, and exporting Markdown.",
  applicationName: "OKK",
  manifest: "./manifest.webmanifest",
  // Reuse the single SVG icon shipped in /public; do not advertise missing PNG assets.
  icons: { icon: [{ url: "./icon.svg", type: "image/svg+xml" }] },
  openGraph: {
    title: "OKK — Markdown Workspace",
    description: "Write, preview, and export Markdown in a focused workspace.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "OKK — Markdown Workspace",
    description: "A focused workspace for Markdown.",
  },
};

export const viewport: Viewport = { themeColor: "#050505", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
