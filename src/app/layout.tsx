import type { Metadata } from "next";
import { Bebas_Neue, Montserrat, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-accent",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "NUTRIQUE | Daily Nutrition. Already Decided.",
  description: "Exquisite nuts and dry fruits for the health-conscious luxury consumer.",
  icons: {
    icon: "/favicon_black.png?v=1",
  },
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Toaster from "@/components/Toaster";
import PageTransition from "@/components/PageTransition";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebas.variable} ${montserrat.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-obsidian text-champagne">
        <Navbar />
        <main className="flex-grow">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
        <Toaster />
        <Footer />
      </body>
    </html>
  );
}
