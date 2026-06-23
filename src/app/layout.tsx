import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sonant — AI That Speaks Like Humans",
  description:
    "Create, scale, and deploy realistic AI voice experiences with powerful, enterprise-grade voice technology.",
  keywords: [
    "AI voice",
    "voice cloning",
    "text to speech",
    "multilingual AI",
    "enterprise AI",
    "Sonant",
  ],
  authors: [{ name: "Sonant" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Sonant — AI That Speaks Like Humans",
    description:
      "Create, scale, and deploy realistic AI voice experiences with powerful, enterprise-grade voice technology.",
    url: "https://sonant.ai",
    siteName: "Sonant",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sonant — AI That Speaks Like Humans",
    description:
      "Realistic AI voice experiences for modern teams.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
