import { skills } from "@/data/content";
import { delay } from "@/lib/reveal";

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="skills__head">
          <p className="eyebrow skills__eyebrow" data-reveal>
            {skills.label}
          </p>
          <h2 className="skills__heading" data-reveal style={delay(0.06)}>
            {skills.title}
          </h2>
        </div>

        <div className="skills__categories">
          {skills.groups.map((group, i) => (
            <section className="skills__category" data-reveal style={delay(i * 0.08)} key={group.title}>
              <h3>{group.title}</h3>
              <ul className="skills__items" aria-label={group.title}>
                {group.items.map((item) => (
                  <li
                    className={skills.featured.includes(item) ? "is-highlighted" : ""}
                    key={item}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
