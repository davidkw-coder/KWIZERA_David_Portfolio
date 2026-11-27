import { skills } from "@/data/content";
import { delay } from "@/lib/reveal";

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="sec-head">
          <p className="eyebrow" data-reveal>
            {skills.label}
          </p>
          <h2 className="h2" data-reveal style={delay(0.06)}>
            {skills.title[0]} <em>{skills.title[1]}</em>
          </h2>
        </div>

        <div className="skills__grid">
          {skills.groups.map((group, i) => (
            <div
              className="skills__cell"
              data-reveal
              style={delay(Math.min(i * 0.05, 0.2))}
              key={group.title}
            >
              <h3 className="skills__title">
                <span>{group.title}</span>
                <span className="count">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </h3>
              <ul className="skills__items">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
