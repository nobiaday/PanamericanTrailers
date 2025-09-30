import Reveal from "./Reveal.jsx";
import { timelineSteps } from "../data/content.js";

function ProcessTimeline() {
  return (
    <section id="proceso" className="section">
      <div className="container">
        <div className="section__intro">
          <Reveal as="p" className="eyebrow">
            Metodolog\u00eda
          </Reveal>
          <Reveal as="h2">Un roadmap claro desde el briefing hasta la entrega en ruta.</Reveal>
        </div>
        <div className="timeline">
          {timelineSteps.map(({ step, title, description }) => (
            <Reveal as="div" className="timeline__item" key={step}>
              <span className="timeline__step">{step}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProcessTimeline;

