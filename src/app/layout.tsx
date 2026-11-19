import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Akbar Zaelani Nugroho — Full-Stack Developer & SOC Analyst",
  description:
    "Portfolio Akbar Zaelani Nugroho: Full-Stack Developer & L2 SOC Analyst dari Bandung. Laravel, Next.js, Wazuh SIEM, Penetration Testing. Lulusan S1 Teknik Informatika Universitas Langlangbuana, IPK 3,55.",
  openGraph: {
    title: "Akbar Zaelani Nugroho — Portfolio",
    description: "Full-Stack Developer & SOC Analyst — Bandung, Indonesia.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-zinc-950 text-zinc-50">{children}</body>
    </html>
  );
}
