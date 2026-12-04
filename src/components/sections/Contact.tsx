"use client";

import { useState } from "react";
import { contact, site, skills } from "@/data/content";
import portrait from "../../../assets/KwizeraDavid_Gradient_HD.png";
import Image from "next/image";

export default function Contact() {
  const [isFlipped, setIsFlipped] = useState(false);
  const channels = [
    { ...contact.channels.find((channel) => channel.label === "LinkedIn")!, icon: "in" },
    { ...contact.channels.find((channel) => channel.label === "Email")!, icon: "✉" },
    {
      label: "Phone",
      value: site.phone,
      href: `tel:${site.phone.replace(/\s/g, "")}`,
      icon: "☎",
    },
  ];

  return (
    <section className="contact" id="contact" aria-label="Contact badge">
      <div className="contact__lanyard" aria-hidden="true">
        <span className="contact__strap" />
        <span className="contact__clip" />
        <span className="contact__ring" />
      </div>

      <div className="contact__badge-reveal" data-reveal>
        <div className={`contact__badge${isFlipped ? " is-flipped" : ""}`}>
          <div className="contact__badge-inner">
            <article
              className="contact__card contact__card--front"
              aria-labelledby="contact-name"
              aria-hidden={isFlipped}
              inert={isFlipped}
            >
              <div className="contact__photo">
                <Image src={portrait} alt={`${site.name}, ${site.role} in ${site.location}`} sizes="(max-width: 768px) 80vw, 320px" loading="lazy" />
                <span className="contact__micro">// CONTACT</span>
                <span className="contact__target" aria-hidden="true" />
                <button
                  className="contact__flip-hint"
                  type="button"
                  onClick={() => setIsFlipped(true)}
                  aria-label="Flip badge to profile details"
                >
                  TAP TO FLIP
                </button>
              </div>

              <div className="contact__identity">
                <h2 id="contact-name">{site.name}</h2>
                <p>{site.role} <span>·</span> {site.location}</p>
              </div>

              <div className="contact__channels">
                {channels.map((channel) => (
                  <a
                    className="contact__channel"
                    href={channel.href}
                    target={channel.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    key={channel.label}
                  >
                    <span className="contact__channel-icon" aria-hidden="true">{channel.icon}</span>
                    <span className="contact__channel-copy">
                      <span className="k">{channel.label}</span>
                      <span className="v">{channel.value}</span>
                    </span>
                    <span className="contact__channel-arrow" aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>

              <a className="contact__back" href="#hero">
                <span aria-hidden="true">↑</span> Back to top
              </a>
            </article>

            <article
              className="contact__card contact__card--back"
              aria-hidden={!isFlipped}
              inert={!isFlipped}
            >
              <p className="contact__back-micro">// PROFILE</p>
              <div>
                <h2>{site.name}</h2>
                <p className="contact__back-role">{site.role} · {site.location}</p>
                <p className="contact__back-copy">{contact.paragraphs[0]}</p>
              </div>
              <ul className="contact__back-tools" aria-label="Core technologies">
                {skills.featured.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
              <button
                className="contact__back contact__flip-back"
                type="button"
                onClick={() => setIsFlipped(false)}
              >
                <span aria-hidden="true">↻</span> Back to contact
              </button>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
