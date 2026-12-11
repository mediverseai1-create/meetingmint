import type { Metadata } from "next";
import { Hanken_Grotesk, Inter, Fragment_Mono } from "next/font/google";
import "./globals.css";

const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const fragment = Fragment_Mono({ variable: "--font-fragment", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: { default: "MeetingMint: turn your best-fit list into booked meetings", template: "%s | MeetingMint" },
  description: "MeetingMint helps sellers define who to target, research accounts, draft outreach and keep every follow-up on track.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${hanken.variable} ${inter.variable} ${fragment.variable}`}>
      <body>{children}</body>
    </html>
  );
}
