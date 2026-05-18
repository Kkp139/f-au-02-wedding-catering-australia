import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", weight: ["400","500","600","700","800","900"], display: "swap" });

export const metadata: Metadata = {
  title: "Petal & Platter | Wedding Catering Sydney NSW | Luxury Event Caterers",
  description: "Sydney's most awarded wedding caterers. Bespoke menus, flawless service, and stunning food presentation for weddings, corporate events, and private celebrations across NSW.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
