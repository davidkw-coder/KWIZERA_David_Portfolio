import type { Metadata } from "next";
import { Space_Grotesk, DM_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/data/content";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Splash from "@/components/Splash";
import Nav from "@/components/Nav";
import ScrollReveal from "@/components/ScrollReveal";
import { absoluteUrl, personJsonLd, siteUrl, websiteJsonLd } from "@/lib/seo";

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

// Set GOOGLE_SITE_VERIFICATION to the token from Search Console. It is omitted
// from metadata until a real token is configured, so no placeholder is shipped.
const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.meta.title, template: `%s | ${site.name}` },
  description: site.meta.description,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.name, url: absoluteUrl("/about") }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    site.name, "Kwizera David Software Developer", "Full Stack Developer in Rwanda",
    "Full Stack Developer in Kigali", "Software Developer in Rwanda",
    "React Developer in Rwanda", "Next.js Developer", "Node.js Developer",
    "Web Application Developer", "Backend Developer", "Frontend Developer",
  ],
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    shortcut: ["/icon.png"],
    apple: [{ url: "/icon.png", type: "image/png" }],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  ...(googleSiteVerification
    ? { verification: { google: googleSiteVerification } }
    : {}),
  openGraph: {
    title: site.meta.title,
    description: site.meta.description,
    type: "website",
    url: absoluteUrl("/"),
    siteName: `${site.name} Portfolio`,
    locale: "en_RW",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} — ${site.role} in Kigali, Rwanda` }],
  },
  twitter: { card: "summary_large_image", title: site.meta.title, description: site.meta.description, images: ["/opengraph-image"] },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${grotesk.variable} ${dmMono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [personJsonLd, websiteJsonLd] }).replace(/</g, "\\u003c") }} />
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
