import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = "https://avalonia-ava2lon.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Avalonia Studio — Software, AI & Automation",
    template: "%s | Avalonia Studio",
  },
  description:
    "Avalonia is an independent software studio building digital products, applied AI and dependable automation. Engineered with intent.",
  applicationName: "Avalonia Studio",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Avalonia Studio",
    title: "Avalonia Studio — Make the complex feel possible",
    description:
      "Independent software studio building digital products, intelligent systems and automation for the real world.",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Avalonia Studio — Software, AI & Automation",
    description:
      "Independent software studio building digital products, intelligent systems and automation.",
  },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080b0f",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
