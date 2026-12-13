import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { SiteVisualsProvider } from "@/context/SiteVisualsContext";
import StoreLayoutWrapper from "@/components/StoreLayoutWrapper";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Luxury Jewelry | Timeless Fine Jewelry",
  description: "Discover timeless fine jewelry crafted with exceptional materials, refined design and enduring elegance.",
  openGraph: {
    title: "Luxury Jewelry | Timeless Fine Jewelry",
    description: "Discover timeless fine jewelry crafted with exceptional materials, refined design and enduring elegance.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorantGaramond.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#F8F7F4] text-[#111111] font-sans selection:bg-[#111111] selection:text-white">
        <SiteVisualsProvider>
          <CartProvider>
            <StoreLayoutWrapper>{children}</StoreLayoutWrapper>
          </CartProvider>
        </SiteVisualsProvider>
      </body>
    </html>
  );
}
