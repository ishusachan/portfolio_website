import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  title: "Ishu Sachan | Cybersecurity & Instrumentation Engineer",
  description:
    "Portfolio of Ishu Sachan, a cybersecurity-focused engineer working across ethical hacking, network analysis, and industrial instrumentation maintenance.",
};

export const viewport: Viewport = {
  themeColor: "#050807",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${jetbrainsMono.variable} crt-scanlines font-mono antialiased`}>
        {children}
      </body>
    </html>
  );
}
