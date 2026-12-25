import Link from "next/link";
import Image from "next/image";
import { links, portrait, profile } from "@/lib/content";
import { HeroNeural, HeroSlabs } from "./motion/HeroCanvases";

function PortraitPlaceholder() {
  return (
    <div className="portrait-placeholder" role="img" aria-label="Portrait placeholder. The owner's photo has not been added yet.">
      <svg viewBox="0 0 300 400" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
        <defs>
          <linearGradient id="pp-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e7ddd0" />
            <stop offset="1" stopColor="#d8cabb" />
          </linearGradient>
        </defs>
        <ellipse cx="150" cy="128" rx="62" ry="74" fill="url(#pp-fill)" stroke="#645A52" strokeOpacity="0.35" />
        <path
          d="M28 400 C34 300 78 236 150 232 C222 236 266 300 272 400 Z"
          fill="url(#pp-fill)"
          stroke="#645A52"
          strokeOpacity="0.35"
        />
      </svg>
      <span className="portrait-placeholder__label">Portrait placeholder</span>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-name" data-scene="hero">
      <div className="hero__inner">
        <h1 id="hero-name" className="hero__title" data-hero="title">
          <span className="sr-only">{profile.fullName}</span>
          <span className="hero__kicker-mask" aria-hidden="true">
            <span className="hero__kicker" data-intro="title">
              Syeda
            </span>
          </span>
          <span className="hero__title-mask" aria-hidden="true">
            <span className="hero__title-text" data-intro="title">
              {profile.brand}
            </span>
          </span>
        </h1>

        <div className="hero__stage">
          <div className="hero__slabs" data-hero="geometry">
            <div className="canvas-fill" data-intro="geometry">
              <HeroSlabs className="canvas-fill" />
            </div>
          </div>
          <figure
            className="hero__portrait"
            data-hero="portrait"
            data-has-photo={portrait ? "" : undefined}
            style={portrait ? { aspectRatio: `${portrait.width} / ${portrait.height}` } : undefined}
          >
            <div className="hero__portrait-inner" data-intro="portrait">
            {portrait ? (
              <Image
                src={portrait.src}
                width={portrait.width}
                height={portrait.height}
                alt={`Portrait of ${profile.fullName}`}
                preload
                sizes="(max-width: 767px) 80vw, 34vw"
              />
            ) : (
              <PortraitPlaceholder />
            )}
            </div>
          </figure>
        </div>

        <div className="hero__intro">
          <p className="hero__role" data-intro="text">
            {profile.headline}
          </p>
          <p className="hero__tagline" data-intro="text">
            {profile.tagline}
          </p>
          <p className="hero__meta" data-intro="text">
            Founder of{" "}
            <a href={links.agency} target="_blank" rel="noopener noreferrer">
              Axonvia
            </a>
            , based in {profile.location}.
          </p>
        </div>

        <div className="hero__aside">
          <div className="hero__neural" data-intro="text">
            <HeroNeural className="canvas-fill" />
          </div>
          <div className="hero__ctas" data-intro="text">
            <Link className="btn btn--solid" href="/work">
              Explore Work
            </Link>
            <Link
              className="btn btn--line"
              href={links.resume ?? "/experience"}
              {...(links.resume ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {links.resume ? "View Resume" : "View Experience"}
            </Link>
          </div>
        </div>
      </div>
      <div className="hero__scroll-cue" aria-hidden="true" data-intro="text">
        <span />
      </div>
    </section>
  );
}
