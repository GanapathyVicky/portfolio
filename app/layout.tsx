import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig, siteUrl } from "@/lib/data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ganapathy Sundaram G — Full Stack Developer",
    template: "%s | Ganapathy Sundaram G",
  },
  description:
    "Full Stack Developer with 2+ years of experience building production-grade applications with React JS, Next.js, NestJS, TypeScript, PostgreSQL, and Prisma ORM.",
  keywords: [
    "Ganapathy Sundaram",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "NestJS Developer",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Prisma ORM",
    "Tirunelveli",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.linkedin }],
  creator: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: `${siteConfig.name} — Portfolio`,
    title: "Ganapathy Sundaram G — Full Stack Developer",
    description:
      "Production-grade full-stack development with React, Next.js, NestJS, TypeScript, PostgreSQL, and Prisma.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ganapathy Sundaram G — Full Stack Developer",
    description:
      "Production-grade full-stack development with React, Next.js, NestJS, TypeScript, PostgreSQL, and Prisma.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#05070f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body
        className="font-sans text-slate-200 antialiased"
        suppressHydrationWarning
        data-gramm="false"
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
