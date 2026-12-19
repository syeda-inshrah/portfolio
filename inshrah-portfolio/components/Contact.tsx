import { links } from "@/lib/content";
import { CopyEmail, MagneticCta } from "./ContactActions";

export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact__inner">
        <h2 id="contact-title" className="contact__title" data-lines>
          <span className="line-mask">
            <span className="line">Let&rsquo;s</span>
          </span>
          <span className="line-mask">
            <span className="line line--accent">build.</span>
          </span>
        </h2>

        <div className="contact__side">
          <p className="contact__lede">
            Hiring, planning a product, or looking for a collaborator on an AI build? Email me and
            I&rsquo;ll get back to you.
          </p>
          <MagneticCta />
        </div>
      </div>

      <div className="contact__links">
        <CopyEmail />
        <ul className="social">
          <li>
            <a href={links.github} target="_blank" rel="noopener noreferrer">
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={links.agency} target="_blank" rel="noopener noreferrer">
              Axonvia<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            {links.resume ? (
              <a href={links.resume} target="_blank" rel="noopener noreferrer">
                Resume (PDF)<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <a href="#experience">Resume: see experience</a>
            )}
          </li>
        </ul>
      </div>

    </section>
  );
}
