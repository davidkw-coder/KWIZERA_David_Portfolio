import { about } from "@/data/content";
import { delay } from "@/lib/reveal";
import portrait from "../../../assets/KwizeraDavid_Gradient_HD.png";
import Image from "next/image";

export default function About({ pageHeading = false }: { pageHeading?: boolean }) {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="about__grid">
          <figure className="about__figure">
            <div className="about__img" data-reveal-img>
              <Image
                src={portrait}
                alt={about.title.join(" ")}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 42vw"
              />
            </div>
            <div className="about__facts">
              {about.facts.map((fact, i) => (
                <div data-reveal style={delay(i * 0.08)} key={fact.k}>
                  <div className="about__fact-k">{fact.k}</div>
                  <div className="about__fact-v">{fact.v}</div>
                </div>
              ))}
            </div>
          </figure>

          <div className="about__body">
            <div className="about__head">
              <p className="eyebrow" data-reveal>
                <span aria-hidden="true">// </span>
                {about.label} · {about.kicker}
              </p>
              {pageHeading ? (
                <h1 className="h2" data-reveal style={delay(0.06)}>
                  {about.title[0]} <em>{about.title[1]}</em>
                </h1>
              ) : (
                <h2 className="h2" data-reveal style={delay(0.06)}>
                  {about.title[0]} <em>{about.title[1]}</em>
                </h2>
              )}
            </div>
            {about.paragraphs.map((paragraph, i) => (
              <p data-reveal style={delay(i * 0.08)} key={i}>
                {paragraph}
              </p>
            ))}

            <div className="about__cv-details">
              <section className="about__cv-block" data-reveal aria-labelledby="about-education">
                <h3 id="about-education">Education</h3>
                <p className="about__cv-title">{about.education.title}</p>
                <p className="about__cv-meta">
                  {about.education.institution} · {about.education.year}
                </p>
                <p className="about__cv-meta">
                  Coursework: {about.education.coursework.join(" · ")}
                </p>
              </section>

              <section className="about__cv-block" data-reveal style={delay(0.08)} aria-labelledby="about-credentials">
                <h3 id="about-credentials">Certifications & recognition</h3>
                <ul className="about__credentials">
                  {about.credentials.map((credential) => (
                    <li key={credential.title}>
                      <span>{credential.title}</span>
                      <span>{credential.issuer}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="about__cv-block" data-reveal style={delay(0.16)} aria-labelledby="about-strengths">
                <h3 id="about-strengths">Professional strengths</h3>
                <ul className="about__strengths">
                  {about.softSkills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
