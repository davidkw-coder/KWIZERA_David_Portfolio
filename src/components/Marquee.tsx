import { skills } from "@/data/content";

/** Infinite horizontal ticker of technologies — repeats once for a seamless loop. */
export default function Marquee() {
  const items = skills.groups.flatMap((group) => group.items);
  const loop = [...items, ...items];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {loop.map((item, i) => (
          <span className="marquee__item" key={`${item}-${i}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
