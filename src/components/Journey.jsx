import { journey } from '../data';

export default function Journey() {
  return (
    <section id="journey" className="band">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="eyebrow">How I got here</p>
          <h2>My journey</h2>
          <p>The path from curiosity to shipping code.</p>
        </div>
        <div className="journey">
          {journey.map((step) => (
            <div className="step reveal" key={step.title}>
              <div className="when">{step.when}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
