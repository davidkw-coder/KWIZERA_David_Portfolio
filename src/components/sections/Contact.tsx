import { contact } from "@/data/content";
import { delay } from "@/lib/reveal";

/** Renders `**bold**` spans inside a paragraph. */
function RichParagraph({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i}>{part.slice(2, -2)}</strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <p className="eyebrow" data-reveal>
          {contact.label}
        </p>
        <h2 className="contact__title" data-reveal style={delay(0.06)}>
          {contact.title[0]}{" "}
          <span className="accent">{contact.title[1]}</span>
        </h2>

        <div className="contact__grid">
          <div className="contact__body">
            {contact.paragraphs.map((paragraph, i) => (
              <p data-reveal style={delay(i * 0.08)} key={i}>
                <RichParagraph text={paragraph} />
              </p>
            ))}
            <div data-reveal style={delay(0.18)}>
              <a className="btn" href={contact.primaryCta.href}>
                {contact.primaryCta.label}
                <span className="btn__arrow">↗</span>
              </a>
            </div>
          </div>

          <div className="contact__channels" data-reveal style={delay(0.14)}>
            {contact.channels.map((channel) => (
              <a
                className="contact__channel"
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                key={channel.label}
              >
                <span className="k">{channel.label}</span>
                <span className="v">{channel.value}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
