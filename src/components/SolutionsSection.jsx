import Reveal from "./Reveal.jsx";
import { solutionSeries } from "../data/content.js";

function SolutionsSection() {
  return (
    <section id="soluciones" className="section">
      <div className="container">
        <div className="section__intro">
          <Reveal as="p" className="eyebrow">
            Portafolio curado
          </Reveal>
          <Reveal as="h2">Soluciones modulares para marcas en movimiento.</Reveal>
        </div>
        <div className="solutions-grid">
          {solutionSeries.map(({ title, description, bullets }) => (
            <Reveal as="article" className="solution-card" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul>
                {bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SolutionsSection;
