"use client";

import { useEffect } from "react";

/**
 * Single global observer that adds `.is-in` to any element carrying a
 * `data-reveal*` attribute once it scrolls into view. Keeps the section
 * components as plain server components.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const selector = "[data-reveal], [data-reveal-line], [data-reveal-img]";
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(selector)
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
