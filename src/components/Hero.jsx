import { Link } from "react-router-dom";
import Reveal from "./Reveal.jsx";

function Hero() {
  return (
    <section id="hero" className="hero section">
      <div className="hero__media" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__overlay" />
        <img
          src="/images/Captura de pantalla 2025-09-29 204934.png"
          alt="Food trailer Panamerican"
          loading="lazy"
        />
      </div>
      <div className="container hero__content">
        <Reveal as="p" className="eyebrow">
          Panamerican Trailers
        </Reveal>
        <Reveal as="h1" className="hero__title hero__title--tight">
          DREAM IT, LIVE IT, TOW IT.
        </Reveal>
        <Reveal as="p" className="hero__subtitle">
          Start your own business with a custom food trailer built to NHSTA standards, premium finishes and a team that
          stays with you from blueprint to launch day.
        </Reveal>
        <Reveal className="hero__actions" as="div">
          <Link to="/#contacto" className="btn btn--primary">
            Get a quote
          </Link>
          <Link to="/builder" className="btn btn--ghost">
            Build yours
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export default Hero;