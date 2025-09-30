const CTA_ITEMS = [
  {
    title: "Meet our trailers",
    body:
      "All our trailers include NHSTA features, electric brakes and traffic lights per county specs. We offer from 10x8\" up to 20x8\" plus custom builds.",
    cta: "Get a quote",
    tone: "primary",
  },
  {
    title: "Highest quality commercial equipment",
    body:
      "Mini-split A/C, UL certified water and gas lines, NSF kitchen equipment and food-grade stainless steel come standard in every build.",
    cta: "View equipment",
    tone: "neutral",
  },
  {
    title: "We offer flexible financing terms",
    body:
      "Take control of your investment with financing plans aligned to your goals. Our team guides you through approval and onboarding.",
    cta: "Contact us",
    tone: "accent",
  },
];

function CTASections() {
  return (
    <section className="section cta-sections">
      <div className="container cta-sections__grid">
        {CTA_ITEMS.map((item) => (
          <article key={item.title} className={`cta-card cta-card--${item.tone}`}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <a href="#contacto" className="cta-card__link">
              {item.cta}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CTASections;