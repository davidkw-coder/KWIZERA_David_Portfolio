import { site } from "@/data/content";

/** Set NEXT_PUBLIC_SITE_URL to the canonical origin used in production. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://kwizera-david-portfolio.vercel.app").replace(/\/$/, "");
export const absoluteUrl = (path = "/") => new URL(path, `${siteUrl}/`).toString();

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: site.name,
  jobTitle: site.role,
  url: siteUrl,
  image: absoluteUrl("/opengraph-image"),
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kigali",
    addressCountry: "RW",
  },
  sameAs: [
    "https://github.com/davidkw-coder",
    "https://linkedin.com/in/kwizera-david-66a029348",
  ],
  knowsAbout: [
    "Full Stack Web Development", "React.js", "Next.js", "TypeScript",
    "JavaScript", "Node.js", "Express.js", "REST APIs", "MySQL",
    "MongoDB", "Tailwind CSS", "Responsive Web Design",
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: `${site.name} Portfolio`,
  url: siteUrl,
  inLanguage: "en",
  author: { "@id": `${siteUrl}/#person` },
};
