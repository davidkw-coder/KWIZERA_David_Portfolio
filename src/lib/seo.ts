import { site } from "@/data/content";

/** Canonical public origin for metadata, JSON-LD, robots, and the sitemap. */
export const siteUrl = "https://kwizera-david.vercel.app";
export const absoluteUrl = (path = "/") => new URL(path, `${siteUrl}/`).toString();

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: site.name,
  jobTitle: site.role,
  url: siteUrl,
  image: absoluteUrl("/kwizera-david-profile.png"),
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kigali",
    addressCountry: "Rwanda",
  },
  sameAs: [
    "https://www.linkedin.com/in/kwizera-david-66a029348",
    "https://github.com/davidkw-coder",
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
  name: site.name,
  alternateName: `${site.name} Portfolio`,
  url: siteUrl,
  inLanguage: "en",
  publisher: { "@id": `${siteUrl}/#person` },
};

export const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${siteUrl}/about#profile`,
  url: absoluteUrl("/about"),
  name: `About ${site.name}`,
  isPartOf: { "@id": `${siteUrl}/#website` },
  mainEntity: { "@id": `${siteUrl}/#person` },
};
