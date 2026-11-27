import type { Metadata } from "next";
import { Space_Grotesk, DM_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/data/content";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Splash from "@/components/Splash";
import Nav from "@/components/Nav";
import ScrollReveal from "@/components/ScrollReveal";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: site.meta.title,
  description: site.meta.description,
  metadataBase: new URL("https://davidkwizera.dev"),
  openGraph: {
    title: site.meta.title,
    description: site.meta.description,
    type: "profile",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${grotesk.variable} ${dmMono.variable}`}>
      <body>
        <Splash />
        <CustomCursor />
        <SmoothScroll />
        <Nav />
        <main>{children}</main>
        <ScrollReveal />
      </body>
    </html>
  );
}
