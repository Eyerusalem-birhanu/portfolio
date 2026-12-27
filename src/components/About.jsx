import { stats } from '../data';

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="about-grid">
          <div className="about-text reveal">
            <p className="eyebrow">About me</p>
            <h2 className="about-title">Changing careers, and all in on code.</h2>
            <p>
              I'm making a real switch into software development. Instead of only watching
              tutorials, I joined the <strong>Evangadi full-stack bootcamp</strong> and
              actually built things with my team: a Netflix-style homepage, a ChatGPT-style
              chat app, and a full question and answer forum with login and a database.
            </p>
            <p>
              I don't have years of experience yet, and I'm honest about that. What I do
              have is momentum, a habit of finishing what I start, and genuine curiosity
              about how things work. I'm looking for a team where I can{' '}
              <strong>contribute, learn quickly, and grow</strong> into a solid developer.
            </p>
            <p className="about-meta">Based in Addis Ababa</p>
          </div>

          <div className="stats reveal">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="num">{s.num}</div>
                <div className="label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
