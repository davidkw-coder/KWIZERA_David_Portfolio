"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/data/content";

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const lastY = useRef(0);
  const pillRef = useRef<HTMLDivElement>(null);

  /* Hide on scroll-down, reveal on scroll-up; add blur once past the top. */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 320 && y > lastY.current);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Track which section is in view for the sliding pill indicator. */
  useEffect(() => {
    const sections = [
      ...nav.map((item) => document.querySelector(item.href)),
      document.querySelector("#contact"),
    ].filter((el): el is Element => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActive(visible.target.id === "about" ? "/about" : `#${visible.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.6] }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* Move the black pill behind the active link. */
  useEffect(() => {
    const pill = pillRef.current;
    if (!pill) return;
    const link = pill.querySelector<HTMLElement>(`a[href="${active}"]`);
    if (!link) {
      setIndicator((prev) => ({ ...prev, width: 0 }));
      return;
    }
    setIndicator({ left: link.offsetLeft, width: link.offsetWidth });
  }, [active]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`nav${scrolled ? " is-scrolled" : ""}${active === "#contact" ? " is-contact" : ""}${
          hidden && !menuOpen && active !== "#contact" ? " is-hidden" : ""
        }`}
      >
        <Link className="nav__logo" href="/" aria-label={`${site.name} — home`}>
          <span className="dot" />
          {site.name}
        </Link>

        <div className="nav__pill" ref={pillRef}>
          <span
            className="nav__indicator"
            style={{
              transform: `translateX(${indicator.left}px)`,
              width: indicator.width,
            }}
            aria-hidden="true"
          />
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href === "#about" ? "/about" : pathname === "/" ? item.href : `/${item.href}`}
              className={`nav__link${active === (item.href === "#about" ? "/about" : item.href) ? " is-active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link className="btn nav__cta" href="/#contact">
          <span>Let&apos;s Talk</span>
          <span className="btn__arrow">↗</span>
        </Link>

        <button
          className="nav__burger"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <span />
          <span />
        </button>
      </header>

      <div className={`menu${menuOpen ? " is-open" : ""}`}>
        <button
          className="menu__close"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        >
          ✕
        </button>
        <nav className="menu__links">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href === "#about" ? "/about" : pathname === "/" ? item.href : `/${item.href}`}
              onClick={() => setMenuOpen(false)}
              style={{ transitionDelay: menuOpen ? `${0.08 * i + 0.1}s` : "0s" }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={() => setMenuOpen(false)}
            style={{ transitionDelay: menuOpen ? "0.42s" : "0s" }}
          >
            Let&apos;s Talk
          </Link>
        </nav>
        <div className="menu__foot">
          <span>{site.email}</span>
          <span>{site.location}</span>
        </div>
      </div>
    </>
  );
}
