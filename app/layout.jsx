import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import AppChrome from "@/components/shared/AppChrome";
import NextTopLoader from 'nextjs-toploader';

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Bakery & Co. | Artisanal Breads, Pastries & Cakes",
    template: "%s | Bakery & Co.",
  },
  description: "Freshly baked sourdough, flaky pastries, and custom celebration cakes handcrafted daily in Dhaka and delivered to your door.",
  openGraph: {
    title: "Bakery & Co. | Artisanal Breads, Pastries & Cakes",
    description: "Freshly baked sourdough, flaky pastries, and celebration cakes delivered fresh across Dhaka.",
    type: "website",
    locale: "en_US",
    siteName: "Bakery & Co.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <NextTopLoader
          color="#556332"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
        />
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
