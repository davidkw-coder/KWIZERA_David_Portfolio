import { work } from "@/data/content";
import { img } from "@/lib/img";
import { delay } from "@/lib/reveal";

export default function Work() {
  return (
    <section className="section" id="work">
      <div className="container">
        <div className="sec-head sec-head--split">
          <div>
            <p className="eyebrow" data-reveal>
              {work.label}
            </p>
            <h2 className="h2" data-reveal style={{ ...delay(0.06), marginTop: "var(--space-5)" }}>
              {work.title[0]} <em>{work.title[1]}</em>
            </h2>
          </div>
          <p className="sec-head__aside" data-reveal style={delay(0.12)}>
            {work.lead}
          </p>
        </div>

        <div className="work__rail">
          {work.projects.map((project) => (
            <article className="work__item" key={project.index}>
              <div className="work__media" data-reveal-img>
                <span className="work__badge">{project.category}</span>
                <img
                  src={img(project.imagePrompt, project.imageSize)}
                  alt={`${project.name} — ${project.category}`}
                  loading="lazy"
                />
              </div>

              <div className="work__info" data-reveal style={delay(0.1)}>
                <span className="work__index">{project.index}</span>
                <h3 className="work__name">{project.name}</h3>
                <p className="work__desc">{project.description}</p>

                <div className="exp__tags">
                  {project.stack.map((tech) => (
                    <span className="tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="work__links">
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    Live site <span className="btn__arrow">↗</span>
                  </a>
                  <a href={project.repoUrl} target="_blank" rel="noreferrer">
                    Source ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
