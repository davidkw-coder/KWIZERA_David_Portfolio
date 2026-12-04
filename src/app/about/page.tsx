import type { Metadata } from "next";
import About from "@/components/sections/About";
import Footer from "@/components/sections/Footer";
import { site } from "@/data/content";
import { absoluteUrl, personJsonLd, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: `About ${site.name} | ${site.role} in Kigali` },
  description: `Learn about ${site.name}, a ${site.role} in Kigali, Rwanda, including his technical background, collaborative project experience, education, and skills in React, Next.js, Node.js, and databases.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About ${site.name} | ${site.role}`,
    description: `Professional background, projects, education, and technical skills of ${site.name}, based in Kigali, Rwanda.`,
    type: "profile",
    url: absoluteUrl("/about"),
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} — ${site.role}` }],
  },
  twitter: { card: "summary_large_image", title: `About ${site.name} | ${site.role}`, description: `${site.role} based in ${site.location}.`, images: ["/opengraph-image"] },
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "@id": `${siteUrl}/about#profile`,
        url: absoluteUrl("/about"),
        name: `About ${site.name}`,
        mainEntity: personJsonLd,
      }).replace(/</g, "\\u003c") }} />
      <About pageHeading />
      <div className="section--dark">
        <Footer />
      </div>
    </>
  );
}
