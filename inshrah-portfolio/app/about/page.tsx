import { PortfolioPage, pageMetadata } from "@/components/PortfolioPage";
import { profile, education } from "@/lib/content";

export const metadata = pageMetadata("about", "Meet Syeda Inshrah Khatoon, AI engineer, full-stack developer and founder of Axonvia in Karachi. Explore her education and certifications.");

export default function AboutPage() {
  return (
    <PortfolioPage section="about">
      <article>
        <header>
          <p>{profile.location}</p>
          <h1>Syeda<br /><em>Inshrah</em><br />Khatoon</h1>
          <p>{profile.headline}</p>
        </header>
        <div>
          <p>{profile.about}</p>
          <h2>Education &amp; certifications</h2>
          <dl>
            {education.map(item => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </article>
    </PortfolioPage>
  );
}
