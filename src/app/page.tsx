import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import Expertise from "@/components/sections/Expertise";
import Marquee from "@/components/Marquee";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Work from "@/components/sections/Work";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Expertise />
      <Marquee />
      <About />
      <Experience />
      <Skills />
      <div className="section--dark">
        <Work />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
