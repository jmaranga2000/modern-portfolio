import type { Metadata } from "next";
import { Poppins, Rajdhani } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  variable: "--font-rajdhani",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "James Mwangi | Full-Stack Developer · Nairobi, Kenya",
  description:
    "Full-stack developer crafting premium web platforms, M-Pesa payment flows, and AI-powered tools — helping Kenyan businesses thrive in the digital economy.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${rajdhani.variable}`}>
      <body>{children}</body>
    </html>
  );
}
