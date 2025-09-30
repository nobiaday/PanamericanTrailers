import Reveal from "./Reveal.jsx";
import { projectTypeOptions } from "../data/content.js";

function ContactSection() {
  return (
    <section id="contacto" className="section section--accent">
      <div className="container contact">
        <div className="contact__intro">
          <Reveal as="p" className="eyebrow">
            Agenda una sesi\u00f3n
          </Reveal>
          <Reveal as="h2">Presentamos el mockup navegable a tu equipo en menos de 48 horas.</Reveal>
          <Reveal as="p" className="lead">
            Coordinamos demo virtual o visita a planta. Podemos integrar tu inventario desde Supabase o Zoho en esta misma
            interfaz.
          </Reveal>
        </div>
        <Reveal as="form" className="contact__form">
          <label>
            <span>Nombre completo</span>
            <input type="text" placeholder="Tu nombre" required />
          </label>
          <label>
            <span>Empresa / Marca</span>
            <input type="text" placeholder="Nombre de tu marca" required />
          </label>
          <label>
            <span>Correo corporativo</span>
            <input type="email" placeholder="nombre@empresa.com" required />
          </label>
          <label>
            <span>Tipo de proyecto</span>
            <select defaultValue={projectTypeOptions[0].value}>
              {projectTypeOptions.map(({ label, value }) => (
                <option value={value} key={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className="contact__textarea">
            <span>Mensaje</span>
            <textarea rows="3" placeholder="Cu\u00e9ntanos tu visi\u00f3n y fecha objetivo" />
          </label>
          <button type="submit" className="btn btn--primary">
            Enviar solicitud
          </button>
        </Reveal>
      </div>
    </section>
  );
}

export default ContactSection;

