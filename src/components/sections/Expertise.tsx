import { expertise } from "@/data/content";
import { delay } from "@/lib/reveal";

export default function Expertise() {
  return (
    <section className="section expertise">
      <div className="container">
        <div className="sec-head">
          <p className="eyebrow" data-reveal>
            {expertise.label}
          </p>
          <h2 className="h2" data-reveal style={delay(0.06)}>
            {expertise.title[0]} <em>{expertise.title[1]}</em>
          </h2>
        </div>

        <div className="expertise__list">
          {expertise.items.map((item, i) => (
            <div
              className="expertise__row"
              data-reveal
              style={delay(Math.min(i * 0.03, 0.24))}
              key={item}
            >
              <span className="expertise__idx">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="expertise__name">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
