import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OKK — Open Developer Platform",
  description: "An open platform for projects, deployments, domains, plugins, code, and developer workflows.",
  applicationName: "OKK",
  manifest: "./manifest.webmanifest",
  icons: { icon: [{ url: "./icon.svg", type: "image/svg+xml" }] },
  openGraph: {
    title: "OKK — Open Developer Platform",
    description: "Build, connect, and ship with OKK.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "OKK — Open Developer Platform",
    description: "An open platform for developer workflows.",
  },
};

export const viewport: Viewport = { themeColor: "#050505", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
