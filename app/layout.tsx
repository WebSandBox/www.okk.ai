import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "OKK — Markdown Workspace", description: "A focused workspace for writing, previewing, and exporting Markdown." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
