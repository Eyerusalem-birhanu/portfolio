import { Link } from 'react-router-dom';
import { projects } from '../data';

export default function Projects() {
  return (
    <section id="work">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="eyebrow">Selected work</p>
          <h2>Projects I built</h2>
          <p>
            These are the projects my team and I built during the bootcamp. Each one taught
            me something different. Click a project to read more about it, or jump straight
            to the code on GitHub.
          </p>
        </div>
        <div className="projects">
          {projects.map((p) => (
            <article className="card reveal" key={p.slug}>
              <Link to={`/projects/${p.slug}`} className="card-media-link">
                {p.image ? (
                  <div className="card-media card-media-img">
                    <img src={p.image} alt={p.imageAlt || p.title} loading="lazy" />
                  </div>
                ) : (
                  <div className={`card-media ${p.media}`}>
                    {p.icon && <img className="brand-icon" src={p.icon} alt="" aria-hidden="true" />}
                    <span>{p.mediaLabel}</span>
                  </div>
                )}
              </Link>
              <div className="card-body">
                <h3>{p.title}</h3>
                <p>{p.short}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="card-links">
                  <Link to={`/projects/${p.slug}`}>View details →</Link>
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer">
                      Live demo ↗
                    </a>
                  )}
                  {p.code && (
                    <a href={p.code} target="_blank" rel="noopener noreferrer">
                      Code ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
