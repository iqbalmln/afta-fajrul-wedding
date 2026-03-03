import type { Metadata } from "next";
import { Cormorant_Garamond, Geist, Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["500"],
});

const swirly = localFont({
  src: "./fonts/SwirlyCanalope_PERSONAL_USE_ONLY.otf",
  variable: "--font-swirly",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Undangan Pernikahan",
  description: "Undangan pernikahan digital",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${cormorant.variable} ${geist.variable} ${swirly.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
