import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { Outfit } from "next/font/google";
import { PwaInstallPrompt } from "@/components/pwa-install-prompt";
import "./globals.css";

/* ── Fonts ─────────────────────────────────────────────────────────────────
   Both fonts are loaded via next/font — NO @import in globals.css.
   CSS variables are injected into <html> so Tailwind font-family utilities
   (font-sans, font-heading) can reference them via tailwind.config.ts.
   ───────────────────────────────────────────────────────────────────────── */
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "Gigans OS",
    template: "%s · Gigans OS",
  },
  description: "The performance management OS for high-performing teams.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Gigans OS",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a14",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${outfit.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-background text-foreground antialiased font-sans">
        {children}
        <PwaInstallPrompt />
      </body>
    </html>
  );
}
