import { hero, site } from "@/data/content";
import Image from "next/image";
import portrait from "../../../assets/KwizeraDavid_Gradient_Hero_HD.png";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__portrait" aria-hidden="true" data-reveal-img>
        <Image src={portrait} alt="" priority sizes="100vw" />
      </div>

      <div className="hero__shade" aria-hidden="true" />

      <h1 className="sr-only">
        {site.name}, {site.role}
      </h1>

      <ul className="hero__socials" aria-label="Social links">
        {hero.socials.map((social) => (
          <li key={social.label}>
            <a href={social.href} target="_blank" rel="noreferrer">
              <span>{social.label}</span>
              <span className="hero__social-handle">{social.handle}</span>
            </a>
          </li>
        ))}
      </ul>

      <a className="hero__scroll" href="#intro" aria-label="Scroll to introduction">
        <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
