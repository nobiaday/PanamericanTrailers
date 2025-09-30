import Reveal from "./Reveal.jsx";
import { featureHighlights } from "../data/content.js";

function WhySection() {
  return (
    <section id="porque" className="section section--dark">
      <div className="container">
        <div className="section__intro">
          <Reveal as="p" className="eyebrow">
            Confianza documentada
          </Reveal>
          <Reveal as="h2">
            Excelencia industrial con visi\u00f3n gastron\u00f3mica.
          </Reveal>
          <Reveal as="p" className="lead">
            Conservamos el ADN de Panamerican Trailers y lo proyectamos a un est\u00e1ndar premium: ingenier\u00eda robusta,
            acabados impecables y tecnolog\u00eda integrada para operaciones eficientes.
          </Reveal>
        </div>
        <div className="features-grid">
          {featureHighlights.map((feature) => (
            <Reveal as="article" className="feature-card" key={feature.id}>
              <span className="feature-card__icon">{feature.id}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhySection;

