export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <span className="badge reveal">
            <span className="dot"></span> Open to junior developer roles
          </span>
          <h1 className="reveal">
            Hi, I'm Eyerusalem.<br />I build things for the <em>web</em>.
          </h1>
          <p className="lead reveal">
            I'm switching careers into tech. I recently finished the{' '}
            <strong>Evangadi full-stack bootcamp</strong>, where my team and I built real,
            working apps with React and Node.js. I'm just getting started, and I'm ready for
            my first developer role.
          </p>
          <div className="hero-actions reveal">
            <a href="#work" className="btn btn-primary">
              View my work →
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in touch
            </a>
          </div>
        </div>

        <div className="hero-photo reveal">
          <img src="/headshot.jpeg" alt="Eyerusalem Birhanu" width="660" height="654" />
        </div>
      </div>
    </section>
  );
}
