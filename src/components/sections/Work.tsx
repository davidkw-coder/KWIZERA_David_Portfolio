import { work } from "@/data/content";
import { delay } from "@/lib/reveal";
import silverbackImage from "../../../assets/Silverback_screenshot.png";
import winnazImage from "../../../assets/Winnaz_Screenshot.png";
import Image from "next/image";

const projectImages = {
  silverback: silverbackImage,
  winnaz: winnazImage,
};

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
          {work.projects.map((project, i) => (
            <article className="work__item" key={project.index}>
              <div className="work__media work__media--screenshot" data-reveal-img style={delay(i * 0.12)}>
                <span className="work__badge">{project.category}</span>
                <Image
                  src={projectImages[project.image as keyof typeof projectImages]}
                  alt={`${project.name} — ${project.category}`}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 58vw"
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

                {project.liveUrl || project.repoUrl ? (
                  <div className="work__links">
                    {project.liveUrl ? (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer">
                        Live site <span className="btn__arrow">↗</span>
                      </a>
                    ) : null}
                    {project.repoUrl ? (
                      <a href={project.repoUrl} target="_blank" rel="noreferrer">
                        Source ↗
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
