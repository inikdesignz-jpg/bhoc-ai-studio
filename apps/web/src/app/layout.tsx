import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env["SITE_URL"] ?? "https://bhoc-ai-studio.inikdesignz.workers.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "INIK AI Studio",
  description: "Create. Edit. Share. Inspire. Professional video production for every ministry and content creator.",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = { themeColor: "#000000", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
