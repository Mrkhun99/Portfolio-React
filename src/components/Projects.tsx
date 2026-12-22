import { projects } from "../data";
import LinkButtons from "./LinkButtons";
import SectionHead from "./SectionHead";

function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <SectionHead
          kicker="04 — Projects"
          title="Things I've built with my team"
        />
        <div className="projects-grid">
          {projects.map((p) => (
            <article key={p.title} className="card project-card reveal">
              <div className="project-banner">
                <img
                  src={p.image}
                  alt={p.title}
                  className="project-cover"
                />
                {p.logo && (
                  <img
                    src={p.logo}
                    alt={`${p.title} logo`}
                    className="project-logo-badge"
                  />
                )}
              </div>
              <div className="project-body">
                <div className="item-head">
                  <div>
                    <span className="card-label">{p.subtitle}</span>
                    <h3>{p.title}</h3>
                    <p className="company">{p.role}</p>
                  </div>
                  <span className="pill">{p.period}</span>
                </div>
                <p>{p.description}</p>
                <div className="tech-row">
                  <span className="tech-label">ROLE TYPE</span>
                  <ul className="tech-tags">
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                {p.technologies && p.technologies.length > 0 && (
                  <div className="tech-row">
                    <span className="tech-label">TECHNOLOGIES</span>
                    <ul className="tech-tags">
                      {p.technologies.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <LinkButtons links={p.links} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
