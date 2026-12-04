import { intro } from "@/data/content";
import { delay } from "@/lib/reveal";

/** Renders `{highlighted}` fragments of the statement in the accent colour. */
function Statement({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\{[^}]+\})/g).map((part, i) =>
        part.startsWith("{") && part.endsWith("}") ? (
          <em className="accent" key={i}>
            {part.slice(1, -1)}
          </em>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export default function Intro() {
  return (
    <section className="section section--dark intro" id="intro">
      <div className="container">
        <div className="intro__grid">
          <div className="intro__lead">
            <p className="eyebrow intro__label" data-reveal>
              <span aria-hidden="true">// </span>
              {intro.label}
            </p>
            <h1
              className="intro__statement"
              data-reveal
              style={{ ...delay(0.08) }}
            >
              <Statement text={intro.statement} />
            </h1>
          </div>

          <div className="intro__aside">
            <div className="intro__body">
              {intro.body.map((paragraph, i) => (
                <p data-reveal style={delay(0.12 + i * 0.08)} key={i}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="intro__stats" data-reveal style={delay(0.2)}>
              {intro.stats.map((stat) => (
                <div className="intro__stat" key={stat.label}>
                  <span className="intro__stat-num">{stat.value}</span>
                  <span className="intro__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
