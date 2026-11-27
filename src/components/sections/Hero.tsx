import { hero, site } from "@/data/content";
import { img } from "@/lib/img";
import { delay } from "@/lib/reveal";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__portrait" data-reveal-img style={delay(1.75)}>
        <img
          src={img(hero.portraitPrompt, "portrait_4_3")}
          alt={`Portrait of ${site.name}`}
        />
      </div>

      <div className="container">
        <p className="eyebrow hero__eyebrow" data-reveal style={delay(1.5)}>
          {hero.eyebrow}
        </p>

        <h1 className="hero__title">
          {hero.headlineLines.map((line, i) => (
            <span
              className="hero__line"
              data-reveal-line
              style={delay(1.6 + i * 0.14)}
              key={line.text}
            >
              <span className={line.accent ? "accent" : undefined}>
                {line.text}
              </span>
            </span>
          ))}
        </h1>

        <div className="hero__bottom">
          <div>
            <p className="hero__intro" data-reveal style={delay(1.95)}>
              {hero.intro}
            </p>
            <div className="hero__actions" data-reveal style={delay(2.05)}>
              {hero.ctas.map((cta) => (
                <a
                  key={cta.href}
                  href={cta.href}
                  className={`btn${cta.primary ? "" : " btn--ghost"}`}
                >
                  {cta.label}
                  <span className="btn__arrow">↗</span>
                </a>
              ))}
            </div>
          </div>

          <ul className="hero__socials" data-reveal style={delay(2.15)}>
            {hero.socials.map((social) => (
              <li key={social.label}>
                <a
                  className="u-link"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {social.label} — {social.handle}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <span className="hero__scroll">
        <span className="line" />
        Scroll to explore
      </span>
    </section>
  );
}
