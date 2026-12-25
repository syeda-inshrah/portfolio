import { education, experience } from "@/lib/content";

export function Experience({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="experience" className="experience" aria-labelledby="experience-title">
      <Heading id="experience-title" className="dark-subtitle" data-reveal>
        Professional journey
      </Heading>
      <div className="timeline" data-timeline>
        <span className="timeline__line" aria-hidden="true">
          <span className="timeline__progress" data-timeline-progress />
        </span>
        <ol className="timeline__list">
        {experience.map((r) => (
          <li key={`${r.org}-${r.title}`} className="timeline__item" data-timeline-item>
            <span className="timeline__marker" aria-hidden="true" />
            <p className="timeline__dates">{r.dates}</p>
            <h3 className="timeline__role">{r.title}</h3>
            <p className="timeline__org">
              {r.org}
              {r.place ? `, ${r.place}` : ""}
            </p>
            <details className="disclosure" open={standalone}>
              <summary>What I did</summary>
              <ul>
                {r.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </details>
          </li>
        ))}
        </ol>
      </div>

      {!standalone && <details className="disclosure disclosure--block" data-reveal>
        <summary>Education and training</summary>
        <dl className="education">
          {education.map((e) => (
            <div key={e.title}>
              <dt>{e.title}</dt>
              <dd>{e.detail}</dd>
            </div>
          ))}
        </dl>
      </details>}
    </section>
  );
}
