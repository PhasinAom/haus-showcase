import type { Metadata } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import "./globals.css";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "HAUS — Premium Clothing",
  description: "Elevated essentials. Considered collections.",
  icons: {
    icon: "/ChatGPT Image May 24, 2026 at 08_15_11 PM.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bodoni.variable} ${jost.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#FAFAFA] text-[#09090B] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
