import type { Metadata } from "next";
import About from "@/components/sections/About";
import Footer from "@/components/sections/Footer";
import { site } from "@/data/content";

export const metadata: Metadata = {
  title: `About — ${site.name}`,
  description: `About ${site.name}: ${site.role} based in ${site.location}.`,
};

export default function AboutPage() {
  return (
    <>
      <About />
      <div className="section--dark">
        <Footer />
      </div>
    </>
  );
}
