import { about } from "@/data/content";
import { delay } from "@/lib/reveal";
import portrait from "../../../assets/KwizeraDavid_Gradient_HD.png";

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="sec-head">
          <p className="eyebrow" data-reveal>
            {about.label} · {about.kicker}
          </p>
          <h2 className="h2" data-reveal style={delay(0.06)}>
            {about.title[0]} <em>{about.title[1]}</em>
          </h2>
        </div>

        <div className="about__grid">
          <figure className="about__figure">
            <div className="about__img" data-reveal-img>
              <img
                src={portrait.src}
                alt={about.title.join(" ")}
                loading="lazy"
              />
            </div>
            <div className="about__facts">
              {about.facts.map((fact) => (
                <div key={fact.k}>
                  <div className="about__fact-k">{fact.k}</div>
                  <div className="about__fact-v">{fact.v}</div>
                </div>
              ))}
            </div>
          </figure>

          <div className="about__body">
            {about.paragraphs.map((paragraph, i) => (
              <p data-reveal style={delay(i * 0.08)} key={i}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
