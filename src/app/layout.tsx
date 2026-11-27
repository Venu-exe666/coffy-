import type { Metadata, Viewport } from "next";
import { Inter, Cinzel } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0B0908",
};

export const metadata: Metadata = {
  title: "COFFY | Crafted in Cold Motion — Artisan Roastery",
  description:
    "Single-origin espresso, velvet sweet cream, and crystal slow-melt ice. Experience cold-extracted artisan coffee crafted in motion.",
  keywords: [
    "artisan coffee",
    "cold brew",
    "specialty coffee",
    "espresso",
    "iced coffee",
    "coffy",
  ],
  authors: [{ name: "COFFY Artisan Roasters" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cinzel.variable}`}>
      <body className="bg-espresso-black text-cream-white font-sans antialiased selection:bg-latte-gold selection:text-espresso-black">
        {children}
      </body>
    </html>
  );
}
