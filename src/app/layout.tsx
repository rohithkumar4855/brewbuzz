import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Brew Buzz | Premium Restaurant & Cafe in Kovur, Nellore",
  description: "Experience the finest Indian traditional meals, biryani, and coffee at Brew Buzz. Where Food Meets Vibe. Located in Kovur, Nellore.",
  keywords: ["Brew Buzz", "Restaurant Kovur", "Nellore Cafe", "South Indian Meals", "Biryani Nellore", "Coffee Shop Kovur"],
};

import { GrainTexture } from "@/components/Decorations";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${playfair.variable} ${montserrat.variable} font-sans antialiased text-coffee-900 bg-white relative`}>
        <GrainTexture />
        {children}
      </body>
    </html>
  );
}


