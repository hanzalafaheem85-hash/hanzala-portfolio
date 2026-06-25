import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/hooks/useTheme";
import { siteConfig } from "@/data/siteConfig";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hanzala Faheem - Software Engineer Portfolio",
  description: "Portfolio of Hanzala Faheem, an aspiring software engineer pursuing a BS in Software Engineering.",
  keywords: ["Software Engineer", "Portfolio", "Software Engineering", "Next.js"],
  authors: [
    {
      name: siteConfig.name,
      url: siteConfig.social.linkedin,
    },
  ],
  openGraph: {
    title: "Hanzala Faheem - Software Engineer",
    description: "Portfolio showcasing the background and contact details of an aspiring software engineer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-gradient-to-b from-slate-900 to-slate-800 dark:from-black dark:to-slate-900 text-white">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
