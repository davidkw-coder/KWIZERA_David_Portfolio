import { experience } from "@/data/content";
import { delay } from "@/lib/reveal";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="sec-head">
          <p className="eyebrow" data-reveal>
            {experience.label}
          </p>
          <h2 className="h2" data-reveal style={delay(0.06)}>
            {experience.title[0]} <em>{experience.title[1]}</em>
          </h2>
        </div>

        <div className="exp__list">
          {experience.roles.map((role, i) => (
            <article
              className="exp__item"
              data-reveal
              style={delay(Math.min(i * 0.06, 0.18))}
              key={role.company}
            >
              <span className="exp__idx">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="exp__main">
                <div>
                  <h3 className="exp__title">{role.title}</h3>
                  <p className="exp__meta">
                    {role.company} · {role.location}
                  </p>
                </div>
                <p className="exp__summary">{role.summary}</p>
                <ul className="exp__highlights">
                  {role.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="exp__aside">
                {role.period ? (
                  <p className="exp__period">
                    {role.period}
                    {role.duration ? (
                      <>
                        <br />
                        <span className="exp__duration">{role.duration}</span>
                      </>
                    ) : null}
                  </p>
                ) : null}
                <div className="exp__tags">
                  {role.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
