import { Link, useParams } from 'react-router-dom';
import { projects } from '../data';
import ThemeToggle from './ThemeToggle';
import Footer from './Footer';

export default function ProjectDetail({ theme, onToggleTheme }) {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  return (
    <>
      <header className="scrolled">
        <div className="wrap">
          <nav>
            <Link to="/" className="brand">
              Eyerusalem<span> Birhanu</span>
            </Link>
            <div className="nav-right">
              <Link to="/" className="back-top">
                ← Home
              </Link>
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            </div>
          </nav>
        </div>
      </header>

      {project ? (
        <main className="detail">
          <div className="wrap">
            <Link to="/#work" className="back-link">
              ← Back to all projects
            </Link>

            {project.image ? (
              <img
                className="detail-shot"
                src={project.image}
                alt={project.imageAlt || project.title}
              />
            ) : (
              <div className={`detail-media ${project.media}`}>
                {project.icon && (
                  <img className="brand-icon brand-icon-lg" src={project.icon} alt="" aria-hidden="true" />
                )}
                <span>{project.mediaLabel}</span>
              </div>
            )}

            <p className="eyebrow">Project</p>
            <h1>{project.title}</h1>
            <p className="detail-lead">{project.short}</p>

            <div className="tags">
              {project.tags.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>

            <div className="detail-actions">
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Visit live site ↗
                </a>
              )}
              <a
                href={project.code}
                target="_blank"
                rel="noopener noreferrer"
                className={project.live ? 'btn btn-ghost' : 'btn btn-primary'}
              >
                View code on GitHub ↗
              </a>
            </div>

            <section className="detail-section">
              <h2>Overview</h2>
              {project.overview.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
              {project.overviewImage && (
                <figure className="detail-figure">
                  <img
                    className="detail-shot detail-shot-capped"
                    src={project.overviewImage}
                    alt={project.overviewImageAlt || project.title}
                  />
                  {project.overviewImageCaption && (
                    <figcaption>{project.overviewImageCaption}</figcaption>
                  )}
                </figure>
              )}
            </section>

            <section className="detail-section">
              <h2>What it does</h2>
              <ul className="feature-list">
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </section>

            <section className="detail-section">
              <h2>Tech used</h2>
              <p className="stack-line">{project.stack}</p>
            </section>

            <section className="detail-section">
              <h2>What I learned</h2>
              <ul className="learn-list">
                {project.learned.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </section>

            <div className="detail-actions detail-footer-nav">
              <Link to="/#work" className="btn btn-ghost">
                ← Back to all projects
              </Link>
            </div>
          </div>
        </main>
      ) : (
        <main className="notfound">
          <h1>Project not found</h1>
          <p>Sorry, I couldn't find that project.</p>
          <Link to="/#work" className="btn btn-primary">
            See all projects
          </Link>
        </main>
      )}

      <Footer />
    </>
  );
}
