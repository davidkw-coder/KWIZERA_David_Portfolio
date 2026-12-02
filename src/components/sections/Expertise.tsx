"use client";

import { useRef, type PointerEvent } from "react";
import { expertise } from "@/data/content";
import { delay } from "@/lib/reveal";

export default function Expertise() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<number | null>(null);

  function moveAmbience(event: PointerEvent<HTMLElement>) {
    const section = sectionRef.current;
    if (!section || event.pointerType !== "mouse") return;

    const bounds = section.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      section.style.setProperty("--pointer-x", `${x * 100}%`);
      section.style.setProperty("--pointer-y", `${y * 100}%`);
      section.style.setProperty("--drift-x", `${(0.5 - x) * 22}px`);
      section.style.setProperty("--drift-y", `${(0.5 - y) * 18}px`);
      frameRef.current = null;
    });
  }

  function resetAmbience() {
    const section = sectionRef.current;
    if (!section) return;
    section.style.setProperty("--pointer-x", "50%");
    section.style.setProperty("--pointer-y", "45%");
    section.style.setProperty("--drift-x", "0px");
    section.style.setProperty("--drift-y", "0px");
  }

  return (
    <section
      ref={sectionRef}
      className="section section--dark expertise"
      onPointerMove={moveAmbience}
      onPointerLeave={resetAmbience}
    >
      <div className="container">
        <div className="expertise__head">
          <p className="eyebrow expertise__label" data-reveal>
            <span aria-hidden="true">// </span>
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
              <span className="expertise__name">{item}</span>
              <span className="expertise__idx" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
