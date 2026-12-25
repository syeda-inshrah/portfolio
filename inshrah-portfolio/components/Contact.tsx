import { links } from "@/lib/content";
import { CopyEmail, MagneticCta } from "./ContactActions";

export function Contact({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact__inner">
        <Heading id="contact-title" className="contact__title" data-lines>
          <span className="line-mask">
            <span className="line">Let&rsquo;s</span>
          </span>
          <span className="line-mask">
            <span className="line line--accent">build.</span>
          </span>
        </Heading>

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
            {standalone ? (
              <a download href="/resume/Syeda_Inshrah_CV.pdf">Download CV (PDF)</a>
            ) : links.resume ? (
              <a href={links.resume} target="_blank" rel="noopener noreferrer">
                Resume (PDF)<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <a href="/experience">Resume: see experience</a>
            )}
          </li>
        </ul>
      </div>

    </section>
  );
}
