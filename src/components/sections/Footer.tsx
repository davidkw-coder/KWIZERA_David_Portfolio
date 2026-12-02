import { footer, site } from "@/data/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__row" data-reveal>
        <span>
          © {new Date().getFullYear()} {site.name} — {footer.note}
        </span>

        <div className="footer__socials">
          {footer.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
            >
              {social.label}
            </a>
          ))}
        </div>

        <a className="footer__top" href="#hero">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
