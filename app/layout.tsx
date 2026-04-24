import type { Metadata } from "next";
import { Inter, Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammed Shanil CK — Mobile, Web & AI Developer",
  description:
    "I craft modern mobile, web and AI-powered experiences. Cross-platform apps, Next.js web platforms, and intelligent systems — built for performance, usability, and seamless UX.",
  keywords: [
    "Flutter Developer",
    "Mobile App Developer",
    "React Developer",
    "Next.js Developer",
    "AI Developer",
    "Portfolio",
    "Muhammed Shanil CK",
  ],
  authors: [{ name: "Muhammed Shanil CK" }],
  openGraph: {
    title: "Muhammed Shanil CK — Portfolio",
    description: "I craft modern mobile, web and AI-powered experiences.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${outfit.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
