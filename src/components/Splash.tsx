"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/content";

/**
 * Intro loader: name + progress bar, then the panel slides away.
 * Runs once per session so navigating around doesn't feel heavy.
 */
export default function Splash() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      setDone(true);
      setHidden(true);
      return;
    }

    document.body.style.overflow = "hidden";
    const start = performance.now();
    const DURATION = 1500;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min((now - start) / DURATION, 1);
      // ease-out
      setProgress(1 - Math.pow(1 - p, 3));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDone(true);
        document.body.style.overflow = "";
        window.setTimeout(() => setHidden(true), 1100);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, []);

  if (hidden) return null;

  return (
    <div className={`splash${done ? " is-done" : ""}`} aria-hidden={done}>
      <div className="splash__inner">
        <p className="splash__label">// THIS IS ME</p>
        <p className="splash__name" aria-label={site.name}>
          Kwizera<br />David<span aria-hidden="true">.</span>
        </p>
      </div>
      <div className="splash__track">
        <div
          className="splash__bar"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </div>
  );
}
