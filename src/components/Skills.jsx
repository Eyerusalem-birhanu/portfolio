import { skills } from '../data';

export default function Skills() {
  return (
    <section id="skills" className="band">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="eyebrow">What I work with</p>
          <h2>My toolkit</h2>
          <p>
            The tools I used to build the projects below, plus the ones I'm still working
            on getting better at.
          </p>
        </div>
        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill reveal" key={skill}>
              <i></i>
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
