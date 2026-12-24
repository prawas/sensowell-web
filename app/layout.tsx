import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { CookieBanner, Footer, Navbar, PageTransition } from "@/components/layout";
import { LanguageProvider } from "@/lib/language";
import { siteConfig } from "@/lib/site";

// Headings font
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

// Body font
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col">
        <LanguageProvider>
          <Navbar />
          <div className="flex flex-1 flex-col">{children}</div>
          <Footer />
          <CookieBanner />
          <PageTransition />
        </LanguageProvider>
      </body>
    </html>
  );
}