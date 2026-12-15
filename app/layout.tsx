import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "Avalonia — Digital products, engineered with intent",
 description: "An independent software studio building thoughtful digital products, applied AI and dependable automation.",
 metadataBase: new URL("https://avalonia-ava2lon.vercel.app"),
 openGraph: { title: "Avalonia Studio", description: "Software, AI and automation for what comes next.", type: "website" }
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}