import { socials, contactEmail } from '../data';

export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <div className="contact reveal">
          <h2>Let's build something.</h2>
          <p>
            I'm open to junior roles, internships, and freelance projects. If you think I'd
            be a good fit, I'd love to hear from you.
          </p>
          <a href={`mailto:${contactEmail}`} className="btn btn-primary">
            Email me →
          </a>
          <div className="socials">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
