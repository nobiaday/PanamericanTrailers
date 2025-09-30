import Reveal from "./Reveal.jsx";
import { testimonialList } from "../data/content.js";

function Testimonials() {
  return (
    <section id="testimonios" className="section section--dark">
      <div className="container testimonials">
        <div className="testimonials__header">
          <Reveal as="p" className="eyebrow">
            Respaldo real
          </Reveal>
          <Reveal as="h2">Marcas que conf\u00edan en Panamerican Trailers.</Reveal>
        </div>
        <div className="testimonial-slider">
          {testimonialList.map(({ quote, name, role }) => (
            <Reveal as="article" className="testimonial-card" key={name}>
              <p className="testimonial-card__quote">{quote}</p>
              <div className="testimonial-card__meta">
                <span className="name">{name}</span>
                <span className="role">{role}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;

